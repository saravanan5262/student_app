import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';
import { captureError } from '../config/logging';

const AppContext = createContext();

const DATA_KEY = 'student_app_data_v1';

const initialState = {
    user: { name: 'Student', email: '' },
    semesters: [], // { id, name, startDate, endDate, isCurrent }
    subjects: [],  // { id, semesterId, name, code, credits, color, professor }
    exams: [],     // { id, subjectId, name, score, total, weight, date, type }
};

export const AppProvider = ({ children }) => {
    const [state, setState] = useState(initialState);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Load Data
    useEffect(() => {
        loadData();
    }, []);

    // Save Data on change
    useEffect(() => {
        if (!loading) {
            saveData();
        }
    }, [state]);

    const loadData = async () => {
        try {
            const json = await AsyncStorage.getItem(DATA_KEY);
            if (json) {
                setState(JSON.parse(json));
            } else {
                // Initialize with dummy data for demo purposes if empty
                // setState(initialState); 
            }
        } catch (e) {
            console.error("Failed to load data", e);
            captureError(e, { source: 'AppContext.loadData' });
            setError('We could not load your saved data. New changes will still be saved locally.');
        } finally {
            setLoading(false);
        }
    };

    const saveData = async () => {
        try {
            await AsyncStorage.setItem(DATA_KEY, JSON.stringify(state));
        } catch (e) {
            console.error("Failed to save data", e);
            captureError(e, { source: 'AppContext.saveData', stateSize: JSON.stringify(state).length });
            setError('We could not save your latest changes. Please try again.');
        }
    };

    // Actions
    const addSemester = (semester) => {
        setState(prev => ({
            ...prev,
            semesters: [...prev.semesters, { ...semester, id: Date.now().toString() }]
        }));
    };

    const addSubject = (subject) => {
        setState(prev => ({
            ...prev,
            subjects: [...prev.subjects, { ...subject, id: Date.now().toString() }]
        }));
    };

    const addExam = (exam) => {
        setState(prev => ({
            ...prev,
            exams: [...prev.exams, { ...exam, id: Date.now().toString() }]
        }));
    };

    const deleteSubject = (id) => {
        setState(prev => ({
            ...prev,
            subjects: prev.subjects.filter(s => s.id !== id),
            exams: prev.exams.filter(e => e.subjectId !== id) // Cascade delete exams
        }));
    };

    const updateSubject = (id, data) => {
        setState(prev => ({
            ...prev,
            subjects: prev.subjects.map(s => s.id === id ? { ...s, ...data } : s)
        }));
    };

    // Selectors/Helpers
    const getSubjectsBySemester = (semesterId) => {
        return state.subjects.filter(s => s.semesterId === semesterId);
    };

    const getSubjectGrade = (subjectId) => {
        const subjectExams = state.exams.filter(e => e.subjectId === subjectId);
        if (subjectExams.length === 0) return 0;

        // Simple Weighted Average or Total Percentage logic
        // Let's assume weighted for now, or just sum of (score/total * weight)
        // If weights aren't used, we might just do simple average.
        // For this MVP, let's assume if weights sum to 100, we use them.
        // Otherwise, just average percentages.

        // Check if weights exist
        const hasWeights = subjectExams.every(e => e.weight > 0);

        if (hasWeights) {
            return subjectExams.reduce((acc, exam) => {
                const percentage = (exam.score / exam.total);
                return acc + (percentage * exam.weight);
            }, 0);
        } else {
            const totalScore = subjectExams.reduce((acc, e) => acc + (e.score / e.total) * 100, 0);
            return totalScore / subjectExams.length;
        }
    };

    const getGPA = (semesterId) => {
        const subs = getSubjectsBySemester(semesterId);
        if (subs.length === 0) return 0.0;

        let totalCredits = 0;
        let totalPoints = 0;

        subs.forEach(sub => {
            const grade = getSubjectGrade(sub.id);
            // Simple Grade Point mapping (Example)
            let point = 0;
            if (grade >= 90) point = 4.0;
            else if (grade >= 80) point = 3.0;
            else if (grade >= 70) point = 2.0;
            else if (grade >= 60) point = 1.0;

            totalPoints += (point * sub.credits);
            totalCredits += Number(sub.credits);
        });

        return totalCredits === 0 ? 0 : (totalPoints / totalCredits).toFixed(2);
    };

    const getCGPA = () => {
        let totalCredits = 0;
        let totalPoints = 0;

        state.subjects.forEach(sub => {
            const grade = getSubjectGrade(sub.id);
            // Reusing logic (should be refactored, but copying for safety/speed)
            let point = 0;
            if (grade >= 90) point = 4.0;
            else if (grade >= 80) point = 3.0;
            else if (grade >= 70) point = 2.0;
            else if (grade >= 60) point = 1.0;

            totalPoints += (point * sub.credits);
            totalCredits += Number(sub.credits);
        });

        return totalCredits === 0 ? "0.00" : (totalPoints / totalCredits).toFixed(2);
    };

    return (
        <AppContext.Provider value={{
            state,
            loading,
            error,
            clearError: () => setError(null),
            addSemester,
            addSubject,
            addExam,
            deleteSubject,
            updateSubject,
            getSubjectsBySemester,
            getSubjectGrade,
            getGPA,
            getCGPA
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);

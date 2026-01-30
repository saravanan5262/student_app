import { Book, Plus, TrendingUp } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Card from '../components/Card';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const DashboardScreen = ({ navigation }) => {
    const { colors } = useTheme();
    const { state: { user, semesters, subjects }, getGPA } = useApp();

    const { currentSemester, currentSubjects, gpa, credits } = React.useMemo(() => {
        const latestSemester = semesters.length > 0 ? semesters[semesters.length - 1] : null;
        const subjectsForSemester = latestSemester ? subjects.filter(s => s.semesterId === latestSemester.id) : [];
        const currentGpa = latestSemester ? getGPA(latestSemester.id) : "0.00";
        const totalCredits = subjectsForSemester.reduce((acc, s) => acc + Number(s.credits || 0), 0);

        return {
            currentSemester: latestSemester,
            currentSubjects: subjectsForSemester,
            gpa: currentGpa,
            credits: totalCredits,
        };
    }, [semesters, subjects, getGPA]);

    const renderHeader = () => (
        <View style={styles.header}>
            <View>
                <Text style={[styles.greeting, { color: colors.textSecondary }]}>Welcome back,</Text>
                <Text style={[styles.username, { color: colors.text }]}>{user.name}</Text>
            </View>
            <TouchableOpacity
                style={[styles.profileBtn, { backgroundColor: colors.surface }]}
                onPress={() => navigation.navigate('Settings')}
            >
                <Text style={{ fontSize: 18 }}>🎓</Text>
            </TouchableOpacity>
        </View>
    );

    const renderOverview = () => (
        <View style={styles.overviewContainer}>
            <Card
                gradient={[colors.primary, colors.secondary]}
                style={styles.gpaCard}
            >
                <View>
                    <Text style={styles.cardLabel}>Current GPA</Text>
                    <Text style={styles.gpaValue}>{gpa}</Text>
                    <Text style={styles.cardSub}>{currentSemester ? currentSemester.name : "No Semester"}</Text>
                </View>
                <View style={styles.iconCircle}>
                    <TrendingUp color="#FFF" size={24} />
                </View>
            </Card>

            <View style={styles.statsRow}>
                <Card style={[styles.statCard, { flex: 1, marginRight: 8 }]}>
                    <Text style={[styles.statValue, { color: colors.text }]}>{credits}</Text>
                    <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Credits</Text>
                </Card>
                <Card style={[styles.statCard, { flex: 1, marginLeft: 8 }]}>
                    <Text style={[styles.statValue, { color: colors.text }]}>{currentSubjects.length}</Text>
                    <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Subjects</Text>
                </Card>
            </View>
        </View>
    );

    const renderEmptyState = () => (
        <View style={styles.emptyState}>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No Active Semester</Text>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                Start by creating a semester to track your subjects and grades.
            </Text>
            <TouchableOpacity
                style={[styles.addBtn, { backgroundColor: colors.primary }]}
                onPress={() => navigation.navigate('AddSemester')}
            >
                <Plus color="#FFF" size={20} />
                <Text style={styles.addBtnText}>Start New Semester</Text>
            </TouchableOpacity>
        </View>
    );

    const renderSubjectItem = (subject) => (
        <TouchableOpacity
            key={subject.id}
            onPress={() => navigation.navigate('SubjectDetail', { subjectId: subject.id })}
        >
            <Card style={[styles.subjectCard, { borderLeftColor: subject.color || colors.primary, borderLeftWidth: 4 }]}>
                <View style={styles.subjectIcon}>
                    <Book color={colors.primary} size={20} />
                </View>
                <View style={styles.subjectInfo}>
                    <Text style={[styles.subjectName, { color: colors.text }]}>{subject.name}</Text>
                    <Text style={[styles.subjectCode, { color: colors.textSecondary }]}>{subject.code || "No Code"}</Text>
                </View>
                <Text style={[styles.gradeBadge, { color: colors.primary }]}>{subject.credits} Cr</Text>
            </Card>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scroll}>
                {renderHeader()}

                {semesters.length > 0 ? (
                    <>
                        {renderOverview()}

                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>My Subjects</Text>
                            <TouchableOpacity onPress={() => navigation.navigate('AddSubject')}>
                                <Text style={[styles.link, { color: colors.primary }]}>+ Add new</Text>
                            </TouchableOpacity>
                        </View>

                        {currentSubjects.length > 0 ? (
                            <View style={styles.list}>
                                {currentSubjects.map(renderSubjectItem)}
                            </View>
                        ) : (
                            <View style={styles.emptySubBox}>
                                <Text style={{ color: colors.textSecondary }}>No subjects added yet.</Text>
                                <TouchableOpacity onPress={() => navigation.navigate('AddSubject')}>
                                    <Text style={{ color: colors.primary, marginTop: 5 }}>Add your first subject</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </>
                ) : renderEmptyState()}

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    scroll: { padding: 20 },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    greeting: { fontSize: 14, fontWeight: '500' },
    username: { fontSize: 24, fontWeight: '700' },
    profileBtn: {
        width: 44, height: 44, borderRadius: 22,
        justifyContent: 'center', alignItems: 'center',
    },
    // Overview
    overviewContainer: { marginBottom: 24 },
    gpaCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
        height: 120,
    },
    cardLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginBottom: 4 },
    gpaValue: { color: '#FFF', fontSize: 36, fontWeight: '800' },
    cardSub: { color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: '500' },
    iconCircle: {
        width: 48, height: 48, borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center', alignItems: 'center'
    },
    statsRow: { flexDirection: 'row' },
    statCard: { alignItems: 'center', paddingVertical: 16 },
    statValue: { fontSize: 20, fontWeight: '700', marginBottom: 4 },
    statLabel: { fontSize: 12 },

    // Empty State
    emptyState: { alignItems: 'center', marginTop: 50, padding: 20 },
    emptyTitle: { fontSize: 20, fontWeight: '700', marginBottom: 10 },
    emptyText: { textAlign: 'center', marginBottom: 24, lineHeight: 22 },
    addBtn: {
        flexDirection: 'row', alignItems: 'center',
        paddingVertical: 12, paddingHorizontal: 24, borderRadius: 100
    },
    addBtnText: { color: '#FFF', fontWeight: '600', marginLeft: 8 },

    // List
    sectionHeader: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: { fontSize: 18, fontWeight: '700' },
    link: { fontSize: 14, fontWeight: '600' },
    list: { gap: 12 },

    subjectCard: { flexDirection: 'row', alignItems: 'center', padding: 16 },
    subjectIcon: {
        width: 40, height: 40, borderRadius: 10,
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        justifyContent: 'center', alignItems: 'center',
        marginRight: 16
    },
    subjectInfo: { flex: 1 },
    subjectName: { fontSize: 16, fontWeight: '600', marginBottom: 2 },
    subjectCode: { fontSize: 13 },
    gradeBadge: { fontSize: 14, fontWeight: '700' },

    emptySubBox: { alignItems: 'center', padding: 20, borderWidth: 1, borderStyle: 'dashed', borderColor: '#ccc', borderRadius: 12 }
});

export default DashboardScreen;

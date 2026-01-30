import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const COLORS = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#6366F1', '#8B5CF6', '#EC4899', '#64748B'];

const AddSubjectScreen = ({ navigation }) => {
    const { colors } = useTheme();
    const { addSubject, state: { semesters } } = useApp();

    const [name, setName] = useState('');
    const [code, setCode] = useState('');
    const [credits, setCredits] = useState('3');
    const [selectedColor, setSelectedColor] = useState(COLORS[4]);

    // Default to latest semester
    const initialSem = semesters.length > 0 ? semesters[semesters.length - 1].id : null;
    const [semesterId, setSemesterId] = useState(initialSem);

    const handleSave = () => {
        if (!name.trim()) {
            Alert.alert("Missing Name", "Please enter a subject name");
            return;
        }
        if (!semesterId) {
            Alert.alert("No Semester", "Please create a semester first.");
            return;
        }

        addSubject({
            semesterId,
            name,
            code,
            credits: parseInt(credits) || 0,
            color: selectedColor,
        });

        navigation.goBack();
    };

    if (!semesterId) {
        return (
            <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={{ color: colors.text, marginBottom: 20 }}>No Semesters Found</Text>
                <Button title="Create Semester" onPress={() => navigation.navigate("AddSemester")} />
            </View>
        );
    }

    return (
        <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.form}>
                <Text style={[styles.label, { color: colors.textSecondary }]}>Subject Name</Text>
                <TextInput
                    style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                    placeholder="Maths"
                    placeholderTextColor={colors.textSecondary}
                    value={name}
                    onChangeText={setName}
                />

                <Text style={[styles.label, { color: colors.textSecondary }]}>Subject Code (Optional)</Text>
                <TextInput
                    style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                    placeholder="MAT101"
                    placeholderTextColor={colors.textSecondary}
                    value={code}
                    onChangeText={setCode}
                />

                <Text style={[styles.label, { color: colors.textSecondary }]}>Credits</Text>
                <TextInput
                    style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                    placeholder="3"
                    placeholderTextColor={colors.textSecondary}
                    value={credits}
                    onChangeText={setCredits}
                    keyboardType="numeric"
                />

                <Text style={[styles.label, { color: colors.textSecondary }]}>Color Label</Text>
                <View style={styles.colorGrid}>
                    {COLORS.map(c => (
                        <TouchableOpacity
                            key={c}
                            style={[styles.colorItem, { backgroundColor: c }, selectedColor === c && styles.colorSelected]}
                            onPress={() => setSelectedColor(c)}
                        />
                    ))}
                </View>

                <View style={{ height: 40 }} />
                <Button title="Save Subject" onPress={handleSave} />
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    form: { padding: 20, gap: 15 },
    label: { fontSize: 14, fontWeight: '600', marginBottom: 5 },
    input: {
        height: 50,
        borderRadius: 12,
        borderWidth: 1,
        paddingHorizontal: 15,
        fontSize: 16,
    },
    colorGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
    colorItem: { width: 40, height: 40, borderRadius: 20 },
    colorSelected: { borderWidth: 3, borderColor: '#FFF', shadowColor: "#000", shadowOpacity: 0.3, elevation: 5 }
});

export default AddSubjectScreen;

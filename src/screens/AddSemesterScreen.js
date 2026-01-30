import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const AddSemesterScreen = ({ navigation }) => {
    const { colors } = useTheme();
    const { addSemester } = useApp();
    const [name, setName] = useState('');

    const handleSave = () => {
        if (!name.trim()) {
            Alert.alert("Error", "Please enter a semester name (e.g., Fall 2024)");
            return;
        }
        addSemester({
            name,
            isCurrent: true, // Auto set as current for now
            startDate: new Date().toISOString(),
        });
        navigation.goBack();
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <Text style={[styles.title, { color: colors.text }]}>New Semester</Text>

            <View style={styles.form}>
                <Text style={[styles.label, { color: colors.textSecondary }]}>Semester Name</Text>
                <TextInput
                    style={[styles.input, {
                        backgroundColor: colors.surface,
                        color: colors.text,
                        borderColor: colors.border
                    }]}
                    placeholder="e.g. Spring 2024"
                    placeholderTextColor={colors.textSecondary}
                    value={name}
                    onChangeText={setName}
                />

                <Button title="Create Semester" onPress={handleSave} style={{ marginTop: 20 }} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    title: { fontSize: 28, fontWeight: '700', marginBottom: 30, marginTop: 10 },
    form: { gap: 15 },
    label: { fontSize: 14, fontWeight: '600', marginBottom: 5 },
    input: {
        height: 50,
        borderRadius: 12,
        borderWidth: 1,
        paddingHorizontal: 15,
        fontSize: 16,
    },
});

export default AddSemesterScreen;

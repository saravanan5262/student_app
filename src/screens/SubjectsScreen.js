import { Book, Plus } from 'lucide-react-native';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Card from '../components/Card';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const SubjectsScreen = ({ navigation }) => {
    const { colors } = useTheme();
    const { state: { semesters, subjects } } = useApp();

    const subjectsBySemester = React.useMemo(() => {
        const map = new Map();
        subjects.forEach(subject => {
            const list = map.get(subject.semesterId) || [];
            list.push(subject);
            map.set(subject.semesterId, list);
        });
        return map;
    }, [subjects]);

    const renderSemesterGroup = ({ item: semester }) => {
        const semSubjects = subjectsBySemester.get(semester.id) || [];
        if (semSubjects.length === 0) return null;

        return (
            <View style={styles.semGroup}>
                <Text style={[styles.semTitle, { color: colors.textSecondary }]}>{semester.name}</Text>
                {semSubjects.map(subject => (
                    <TouchableOpacity
                        key={subject.id}
                        onPress={() => navigation.navigate('SubjectDetail', { subjectId: subject.id })}
                    >
                        <Card style={[styles.subjectCard, { backgroundColor: colors.surface }]}>
                            <View style={[styles.iconBox, { backgroundColor: subject.color + '20' }]}>
                                <Book size={20} color={subject.color || colors.primary} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={[styles.name, { color: colors.text }]}>{subject.name}</Text>
                                <Text style={[styles.code, { color: colors.textSecondary }]}>{subject.code}</Text>
                            </View>
                            <Text style={[styles.credits, { color: colors.primary }]}>{subject.credits} Cr</Text>
                        </Card>
                    </TouchableOpacity>
                ))}
            </View>
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
            <View style={styles.header}>
                <Text style={[styles.title, { color: colors.text }]}>Subjects</Text>
                <TouchableOpacity onPress={() => navigation.navigate('AddSubject')}>
                    <Plus color={colors.primary} size={28} />
                </TouchableOpacity>
            </View>

            <FlatList
                data={semesters.slice().reverse()} // Show newest first
                keyExtractor={item => item.id}
                renderItem={renderSemesterGroup}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={{ color: colors.textSecondary }}>No semesters found.</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'
    },
    title: { fontSize: 32, fontWeight: '700' },
    list: { paddingHorizontal: 20, paddingBottom: 20 },
    semGroup: { marginBottom: 24 },
    semTitle: { fontSize: 14, fontWeight: '700', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 },
    subjectCard: {
        flexDirection: 'row', alignItems: 'center', padding: 16, marginBottom: 12,
        borderRadius: 16
    },
    iconBox: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
    name: { fontSize: 16, fontWeight: '600' },
    code: { fontSize: 13 },
    credits: { fontSize: 14, fontWeight: '700' },
    empty: { padding: 20, alignItems: 'center' }
});

export default SubjectsScreen;

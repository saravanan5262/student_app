import { Calendar, Plus, Trash2, X } from 'lucide-react-native';
import { useState } from 'react';
import { Dimensions, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import Card from '../components/Card';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const SubjectDetailScreen = ({ route, navigation }) => {
    const { subjectId } = route.params || {};
    const { colors, isDark } = useTheme();
    const { state: { subjects, exams }, addExam, deleteSubject } = useApp();

    const [modalVisible, setModalVisible] = useState(false);
    const [examName, setExamName] = useState('');
    const [score, setScore] = useState('');
    const [total, setTotal] = useState('100');
    const [weight, setWeight] = useState('');

    const subject = subjects.find(s => s.id === subjectId);
    const subjectExams = exams.filter(e => e.subjectId === subjectId);

    if (!subject) {
        return (
            <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={{ color: colors.text }}>Subject not found</Text>
                <Button title="Go Back" onPress={() => navigation.goBack()} style={{ width: 200, marginTop: 20 }} />
            </View>
        );
    }

    const handleDelete = () => {
        deleteSubject(subjectId);
        navigation.goBack();
    };

    const handleAddExam = () => {
        if (!examName || !score) return;
        addExam({
            subjectId,
            name: examName,
            score: parseFloat(score),
            total: parseFloat(total),
            weight: parseFloat(weight) || 0,
            date: new Date().toISOString()
        });
        setModalVisible(false);
        setExamName('');
        setScore('');
        setTotal('100');
        setWeight('');
    };

    // Chart Data
    const chartLabels = subjectExams.map((e, index) => index + 1); // e.g., 1, 2, 3
    const chartData = subjectExams.map(e => (e.score / e.total) * 100);

    const hasData = chartData.length > 0;

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scroll}>

                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={[styles.title, { color: colors.text }]}>{subject.name}</Text>
                        <Text style={[styles.code, { color: colors.textSecondary }]}>{subject.code} • {subject.credits} Credits</Text>
                    </View>
                    <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
                        <Trash2 color={colors.error} size={24} />
                    </TouchableOpacity>
                </View>

                {/* Analytics Card */}
                {hasData ? (
                    <View style={styles.chartContainer}>
                        <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 10 }]}>Performance Trend</Text>
                        <LineChart
                            data={{
                                labels: chartLabels.map(String),
                                datasets: [{ data: chartData }]
                            }}
                            width={Dimensions.get("window").width - 40}
                            height={220}
                            yAxisSuffix="%"
                            chartConfig={{
                                backgroundColor: isDark ? colors.surface : "#ffffff",
                                backgroundGradientFrom: isDark ? colors.surface : "#ffffff",
                                backgroundGradientTo: isDark ? colors.surface : "#ffffff",
                                decimalPlaces: 0,
                                color: (opacity = 1) => subject.color || colors.primary,
                                labelColor: (opacity = 1) => colors.textSecondary,
                                style: { borderRadius: 16 },
                                propsForDots: { r: "5", strokeWidth: "2", stroke: colors.background }
                            }}
                            bezier
                            style={{ borderRadius: 16, marginVertical: 8 }}
                        />
                    </View>
                ) : (
                    <Card style={styles.emptyChart}>
                        <Text style={{ color: colors.textSecondary }}>Add exams to see your performance graph.</Text>
                    </Card>
                )}

                {/* Exams List */}
                <View style={styles.listHeader}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Assessments</Text>
                    <TouchableOpacity style={styles.addSmallBtn} onPress={() => setModalVisible(true)}>
                        <Plus color="#FFF" size={20} />
                    </TouchableOpacity>
                </View>

                {subjectExams.length === 0 && (
                    <View style={styles.emptyList}>
                        <Text style={{ color: colors.textSecondary }}>No exams yet.</Text>
                    </View>
                )}

                {subjectExams.map(exam => (
                    <Card key={exam.id} style={[styles.examCard, { backgroundColor: colors.surface }]}>
                        <View>
                            <Text style={[styles.examName, { color: colors.text }]}>{exam.name}</Text>
                            <View style={styles.dateRow}>
                                <Calendar size={12} color={colors.textSecondary} />
                                <Text style={[styles.examDate, { color: colors.textSecondary }]}>
                                    {new Date(exam.date).toLocaleDateString()}
                                </Text>
                            </View>
                        </View>
                        <View style={styles.scoreBox}>
                            <Text style={[styles.score, { color: subject.color || colors.primary }]}>{exam.score}/{exam.total}</Text>
                            <Text style={[styles.percentage, { color: colors.textSecondary }]}>{Math.round((exam.score / exam.total) * 100)}%</Text>
                        </View>
                    </Card>
                ))}

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Add Exam Modal */}
            <Modal animationType="slide" transparent={true} visible={modalVisible}>
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, { color: colors.text }]}>Add Result</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <X color={colors.text} size={24} />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.form}>
                            <Text style={[styles.label, { color: colors.textSecondary }]}>Exam Name (e.g. Midterm)</Text>
                            <TextInput
                                style={[styles.input, { borderColor: colors.border, color: colors.text, backgroundColor: colors.surface }]}
                                value={examName} onChangeText={setExamName}
                                placeholder="Exam Name" placeholderTextColor={colors.textSecondary}
                            />

                            <View style={styles.row}>
                                <View style={{ flex: 1, marginRight: 10 }}>
                                    <Text style={[styles.label, { color: colors.textSecondary }]}>Score</Text>
                                    <TextInput
                                        style={[styles.input, { borderColor: colors.border, color: colors.text, backgroundColor: colors.surface }]}
                                        value={score} onChangeText={setScore} keyboardType="numeric"
                                        placeholder="0" placeholderTextColor={colors.textSecondary}
                                    />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={[styles.label, { color: colors.textSecondary }]}>Total</Text>
                                    <TextInput
                                        style={[styles.input, { borderColor: colors.border, color: colors.text, backgroundColor: colors.surface }]}
                                        value={total} onChangeText={setTotal} keyboardType="numeric"
                                        placeholder="100" placeholderTextColor={colors.textSecondary}
                                    />
                                </View>
                            </View>

                            <Text style={[styles.label, { color: colors.textSecondary }]}>Weightage % (Optional)</Text>
                            <TextInput
                                style={[styles.input, { borderColor: colors.border, color: colors.text, backgroundColor: colors.surface }]}
                                value={weight} onChangeText={setWeight} keyboardType="numeric"
                                placeholder="e.g. 30" placeholderTextColor={colors.textSecondary}
                            />

                            <Button title="Save Result" onPress={handleAddExam} style={{ marginTop: 20 }} />
                        </View>
                    </View>
                </View>
            </Modal>

        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    scroll: { padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
    title: { fontSize: 24, fontWeight: '700' },
    code: { fontSize: 16, marginTop: 4 },

    chartContainer: { marginBottom: 30, alignItems: 'center' },
    emptyChart: { padding: 30, alignItems: 'center', marginBottom: 30 },

    sectionTitle: { fontSize: 18, fontWeight: '700' },
    listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    addSmallBtn: {
        backgroundColor: '#6366F1', width: 32, height: 32, borderRadius: 16,
        justifyContent: 'center', alignItems: 'center'
    },

    examCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, padding: 16 },
    examName: { fontSize: 16, fontWeight: '600' },
    examDate: { fontSize: 12, marginLeft: 6 },
    dateRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    scoreBox: { alignItems: 'flex-end' },
    score: { fontSize: 18, fontWeight: '700' },
    percentage: { fontSize: 12 },
    emptyList: { padding: 20, alignItems: 'center', borderStyle: 'dashed', borderWidth: 1, borderColor: '#ccc', borderRadius: 12 },

    // Modal
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
    modalContent: { padding: 20, borderTopLeftRadius: 24, borderTopRightRadius: 24, minHeight: 400 },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    modalTitle: { fontSize: 20, fontWeight: '700' },
    form: { gap: 15 },
    label: { fontSize: 14, fontWeight: '600', marginBottom: 5 },
    input: { height: 50, borderWidth: 1, borderRadius: 12, paddingHorizontal: 15, fontSize: 16 },
    row: { flexDirection: 'row' }
});

export default SubjectDetailScreen;

import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import Card from '../components/Card';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const AnalyticsScreen = () => {
    const { colors, isDark } = useTheme();
    const { state: { semesters }, getGPA, getCGPA } = useApp();
    const [calculatedCGPA, setCalculatedCGPA] = React.useState(null);

    const { labels, data, hasData, highestGpa } = React.useMemo(() => {
        const labelsLocal = semesters.map(s => s.name);
        const dataLocal = semesters.map(s => parseFloat(getGPA(s.id)));
        const hasDataLocal = semesters.length > 0;
        const highestLocal = dataLocal.length > 0 ? Math.max(...dataLocal) : 0;

        return {
            labels: labelsLocal,
            data: dataLocal,
            hasData: hasDataLocal,
            highestGpa: highestLocal,
        };
    }, [semesters, getGPA]);

    const handleCalculateCGPA = () => {
        const val = getCGPA();
        setCalculatedCGPA(val);
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scroll}>
                <Text style={[styles.title, { color: colors.text }]}>Analytics</Text>

                <Card style={[styles.statCard, { backgroundColor: colors.surface, marginBottom: 20 }]}>
                    <Text style={[styles.statTitle, { color: colors.textSecondary }]}>Cumulative GPA</Text>
                    <View style={styles.cgpaRow}>
                        <Text style={[styles.statVal, { color: colors.primary, fontSize: 40 }]}>
                            {calculatedCGPA !== null ? calculatedCGPA : "-.--"}
                        </Text>
                        <Button
                            title="Calculate"
                            onPress={handleCalculateCGPA}
                            style={{ width: 120, height: 40 }}
                            variant="secondary"
                        />
                    </View>
                </Card>

                {hasData ? (
                    <>
                        <Card style={styles.chartCard} gradient={[colors.surface, colors.surface]}>
                            <Text style={[styles.chartTitle, { color: colors.text }]}>GPA Trend</Text>
                            <LineChart
                                data={{
                                    labels: labels,
                                    datasets: [{ data: data }]
                                }}
                                width={Dimensions.get("window").width - 80}
                                height={220}
                                fromZero
                                yAxisInterval={1}
                                chartConfig={{
                                    backgroundColor: isDark ? colors.surface : "#fff",
                                    backgroundGradientFrom: isDark ? colors.surface : "#fff",
                                    backgroundGradientTo: isDark ? colors.surface : "#fff",
                                    decimalPlaces: 2,
                                    color: (opacity = 1) => colors.primary,
                                    labelColor: (opacity = 1) => colors.textSecondary,
                                    propsForDots: { r: "6", strokeWidth: "2", stroke: colors.background }
                                }}
                                bezier
                                style={{ borderRadius: 16 }}
                            />
                        </Card>

                        <Card style={[styles.statCard, { backgroundColor: colors.surface }]}>
                            <Text style={[styles.statTitle, { color: colors.textSecondary }]}>Highest GPA</Text>
                            <Text style={[styles.statVal, { color: colors.success }]}>{highestGpa.toFixed(2)}</Text>
                        </Card>
                    </>
                ) : (
                    <View style={styles.empty}>
                        <Text style={{ color: colors.textSecondary }}>Not enough data to generate analytics.</Text>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    scroll: { padding: 20 },
    title: { fontSize: 32, fontWeight: '700', marginBottom: 20 },
    chartCard: { padding: 20, marginBottom: 20, alignItems: 'center' },
    chartTitle: { fontSize: 18, fontWeight: '600', marginBottom: 15, alignSelf: 'flex-start' },
    empty: { marginTop: 50, alignItems: 'center' },

    statCard: { padding: 20, marginBottom: 10 },
    statTitle: { fontSize: 14, fontWeight: '600', textTransform: 'uppercase' },
    statVal: { fontSize: 32, fontWeight: '800', marginTop: 5 },
    cgpaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }
});

export default AnalyticsScreen;

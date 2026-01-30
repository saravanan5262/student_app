import { StyleSheet, Switch, Text, View } from 'react-native';
import Button from '../components/Button';
import { AUTH_ENABLED } from '../config/env';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const SettingsScreen = () => {
    const { colors, isDark, toggleTheme } = useTheme();
    const { signOut } = useAuth();

    const handleLogout = () => {
        if (!AUTH_ENABLED) {
            return;
        }
        signOut();
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <Text style={[styles.text, { color: colors.text }]}>Settings</Text>
            <View style={styles.row}>
                <Text style={{ color: colors.text }}>Dark Mode</Text>
                <Switch value={isDark} onValueChange={toggleTheme} />
            </View>

            {AUTH_ENABLED && (
                <View style={{ marginTop: 40, width: '100%' }}>
                    <Button title="Logout" onPress={handleLogout} variant="secondary" />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    text: { fontSize: 20, marginBottom: 20 },
    row: { flexDirection: 'row', alignItems: 'center', width: 200, justifyContent: 'space-between' },
});

export default SettingsScreen;

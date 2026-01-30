import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import Button from '../components/Button';
import { AUTH_ENABLED } from '../config/env';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const LoginScreen = () => {
    const { colors } = useTheme();
    const { signIn } = useAuth();
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');

    const handleSignIn = async () => {
        if (!AUTH_ENABLED) {
            // Should not normally happen, but keep behavior safe.
            return;
        }

        if (!email.trim() || !password.trim()) {
            Alert.alert('Missing details', 'Please enter your email and password to continue.');
            return;
        }

        await signIn();
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <LinearGradient
                colors={['#4F46E5', '#7C3AED']}
                style={styles.background}
            />

            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.logo}>StudentApp</Text>
                    <Text style={styles.tagline}>Manage your academic life seamlessly.</Text>
                </View>

                <View style={[styles.card, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.welcome, { color: colors.text }]}>Welcome Back</Text>

                    <View style={styles.form}>
                        <TextInput
                            style={[styles.input, { backgroundColor: colors.background, color: colors.text }]}
                            placeholder="Email Address"
                            placeholderTextColor={colors.textSecondary}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={email}
                            onChangeText={setEmail}
                        />
                        <TextInput
                            style={[styles.input, { backgroundColor: colors.background, color: colors.text }]}
                            placeholder="Password"
                            placeholderTextColor={colors.textSecondary}
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                        />

                        <Button title="Sign In" onPress={handleSignIn} style={{ marginTop: 10 }} />

                        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
                            Don't have an account? <Text style={{ color: colors.primary, fontWeight: '700' }}>Sign Up</Text>
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    background: { position: 'absolute', width: '100%', height: '50%' },
    content: { flex: 1, justifyContent: 'center', padding: 20 },
    header: { alignItems: 'center', marginBottom: 40, marginTop: 60 },
    logo: { fontSize: 40, fontWeight: '800', color: '#FFF' },
    tagline: { fontSize: 16, color: 'rgba(255,255,255,0.8)', marginTop: 5 },

    card: {
        borderRadius: 24, padding: 30,
        shadowColor: "#000", shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 20, elevation: 10
    },
    welcome: { fontSize: 24, fontWeight: '700', marginBottom: 20, textAlign: 'center' },
    form: { gap: 15 },
    input: { height: 50, borderRadius: 12, paddingHorizontal: 15, fontSize: 16 },
    footerText: { textAlign: 'center', marginTop: 15, fontSize: 14 }
});

export default LoginScreen;

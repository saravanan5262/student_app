import { LinearGradient } from 'expo-linear-gradient';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const Button = ({ title, onPress, variant = 'primary', loading = false, style, icon }) => {
    const { colors } = useTheme();

    const isPrimary = variant === 'primary';
    const bgColors = isPrimary
        ? [colors.primary, '#818CF8'] // Gradient for primary
        : [colors.surface, colors.surface]; // Solid for secondary

    const textColor = isPrimary ? '#FFF' : colors.text;

    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            disabled={loading}
            style={[styles.container, style]}
        >
            <LinearGradient
                colors={bgColors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.gradient, !isPrimary && { borderWidth: 1, borderColor: colors.border }]}
            >
                {loading ? (
                    <ActivityIndicator color={textColor} />
                ) : (
                    <>
                        {icon && icon}
                        <Text style={[styles.text, { color: textColor, marginLeft: icon ? 8 : 0 }]}>{title}</Text>
                    </>
                )}
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 12,
        overflow: 'hidden',
        width: '100%',
    },
    gradient: {
        paddingVertical: 14,
        paddingHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
    },
});

export default Button;

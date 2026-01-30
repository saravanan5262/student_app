import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const Card = ({ children, style, gradient, onPress }) => {
    const { colors, isDark } = useTheme();

    const Container = onPress ? TouchableOpacity : View;

    const baseStyle = [
        styles.card,
        {
            backgroundColor: gradient ? 'transparent' : colors.card,
            shadowColor: colors.shadow,
        },
        style
    ];

    if (gradient) {
        return (
            <Container onPress={onPress} activeOpacity={0.8} style={[styles.wrapper, style]}>
                <LinearGradient
                    colors={gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.card, { width: '100%', height: '100%' }]}
                >
                    {children}
                </LinearGradient>
            </Container>
        );
    }

    return (
        <Container onPress={onPress} style={baseStyle}>
            {children}
        </Container>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        borderRadius: 16,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 4,
    },
    card: {
        padding: 20,
        borderRadius: 16,
        // Default Shadow
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
});

export default Card;

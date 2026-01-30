import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { captureError } from '../config/logging';
import { useTheme } from '../context/ThemeContext';
import Button from './Button';

class ErrorBoundaryInner extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, info) {
        console.error('Unexpected app error:', error, info);
        captureError(error, { source: 'ErrorBoundary', info });
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null });
    };

    render() {
        const { hasError } = this.state;
        const { colors } = this.props.theme;

        if (hasError) {
            return (
                <View style={[styles.container, { backgroundColor: colors.background }]}>
                    <View style={[styles.card, { backgroundColor: colors.surface }]}>
                        <Text style={[styles.title, { color: colors.text }]}>
                            Something went wrong
                        </Text>
                        <Text style={[styles.message, { color: colors.textSecondary }]}>
                            An unexpected error occurred. You can try continuing to use the app, or
                            close and reopen it.
                        </Text>
                        <Button
                            title="Try Again"
                            onPress={this.handleReset}
                            style={styles.button}
                        />
                    </View>
                </View>
            );
        }

        return this.props.children;
    }
}

const ErrorBoundary = ({ children }) => {
    const theme = useTheme();
    return <ErrorBoundaryInner theme={theme}>{children}</ErrorBoundaryInner>;
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    card: {
        width: '100%',
        borderRadius: 16,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
        elevation: 6,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 8,
    },
    message: {
        fontSize: 14,
        marginBottom: 16,
    },
    button: {
        marginTop: 8,
    },
});

export default ErrorBoundary;


import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const ErrorBanner = ({ message, onDismiss }) => {
    const { colors } = useTheme();

    if (!message) return null;

    return (
        <View style={[styles.container, { backgroundColor: colors.error }]}>
            <Text style={[styles.text, { color: '#FFF' }]} numberOfLines={2}>
                {message}
            </Text>
            {onDismiss && (
                <TouchableOpacity onPress={onDismiss} style={styles.closeButton} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                    <Text style={styles.closeText}>×</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 40,
        left: 16,
        right: 16,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        zIndex: 1000,
    },
    text: {
        flex: 1,
        fontSize: 13,
        fontWeight: '500',
    },
    closeButton: {
        marginLeft: 8,
    },
    closeText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
    },
});

export default ErrorBanner;


import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import ErrorBanner from './src/components/ErrorBanner';
import ErrorBoundary from './src/components/ErrorBoundary';
import GlobalLoader from './src/components/GlobalLoader';
import { AppProvider, useApp } from './src/context/AppContext';
import { AuthProvider } from './src/context/AuthContext';
import { ThemeProvider } from './src/context/ThemeContext';
import AppNavigator from './src/navigation/AppNavigator';

const RootShell = () => {
    const { error, clearError } = useApp();

    return (
        <>
            <AppNavigator />
            <GlobalLoader />
            <ErrorBanner message={error} onDismiss={clearError} />
            <StatusBar style="auto" />
        </>
    );
};

export default function App() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <AppProvider>
                    <AuthProvider>
                        <ThemeProvider>
                            <ErrorBoundary>
                                <RootShell />
                            </ErrorBoundary>
                        </ThemeProvider>
                    </AuthProvider>
                </AppProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}

import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { AUTH_ENABLED } from '../config/env';
import { captureError } from '../config/logging';

const STORAGE_KEY = 'auth_is_authenticated_v1';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(!AUTH_ENABLED);
    const [authLoading, setAuthLoading] = useState(AUTH_ENABLED);

    useEffect(() => {
        if (!AUTH_ENABLED) {
            return;
        }

        const loadAuth = async () => {
            try {
                const stored = await AsyncStorage.getItem(STORAGE_KEY);
                if (stored === 'true') {
                    setIsAuthenticated(true);
                } else {
                    setIsAuthenticated(false);
                }
            } catch (e) {
                console.error('Failed to load auth state', e);
                captureError(e, { source: 'AuthContext.loadAuth' });
                // Fall back to not authenticated for safety.
                setIsAuthenticated(false);
            } finally {
                setAuthLoading(false);
            }
        };

        loadAuth();
    }, []);

    const signIn = async () => {
        if (!AUTH_ENABLED) return;
        try {
            setIsAuthenticated(true);
            await AsyncStorage.setItem(STORAGE_KEY, 'true');
        } catch (e) {
            console.error('Failed to persist auth state on signIn', e);
            captureError(e, { source: 'AuthContext.signIn' });
        }
    };

    const signOut = async () => {
        if (!AUTH_ENABLED) return;
        try {
            setIsAuthenticated(false);
            await AsyncStorage.setItem(STORAGE_KEY, 'false');
        } catch (e) {
            console.error('Failed to persist auth state on signOut', e);
            captureError(e, { source: 'AuthContext.signOut' });
        }
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, authLoading, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return ctx;
};


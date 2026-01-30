// Centralised place for environment-driven configuration.
// Expo will inline variables that start with EXPO_PUBLIC_ at build time.

export const getEnv = (key, fallback) => {
    const value = process.env[key];
    if (value === undefined || value === null || value === '') {
        return fallback;
    }
    return value;
};

export const ENVIRONMENT = getEnv('EXPO_PUBLIC_ENVIRONMENT', 'development');

// Example API base URL, not used by default in this offline-first app.
// When you add a backend, import this constant instead of hardcoding URLs.
export const API_BASE_URL = getEnv('EXPO_PUBLIC_API_BASE_URL', '');

// Toggle for local authentication flow. When false (default), the app behaves
// exactly as before with no login gate.
export const AUTH_ENABLED = getEnv('EXPO_PUBLIC_AUTH_ENABLED', 'false') === 'true';

// Optional DSN for production crash/error logging (e.g. Sentry).
export const SENTRY_DSN = getEnv('EXPO_PUBLIC_SENTRY_DSN', '');



import { ENVIRONMENT, SENTRY_DSN } from './env';

const isProduction = ENVIRONMENT === 'production';
const hasDsn = !!SENTRY_DSN;

let externalErrorLogger = null;

/**
 * Register a concrete error logger, for example:
 *
 * import * as Sentry from '@sentry/react-native';
 * import { registerErrorLogger } from '@/config/logging';
 *
 * Sentry.init({ dsn: SENTRY_DSN, tracesSampleRate: 1.0 });
 * registerErrorLogger((error, context) =>
 *   Sentry.captureException(error, { extra: context })
 * );
 */
export const registerErrorLogger = (loggerFn) => {
    externalErrorLogger = loggerFn;
};

export const LOGGING_ENABLED = isProduction && hasDsn;

export const captureError = (error, context = {}) => {
    if (LOGGING_ENABLED && typeof externalErrorLogger === 'function') {
        try {
            externalErrorLogger(error, context);
            return;
        } catch (e) {
            // Avoid crashing the app from logging itself.
        }
    }

    // In development, keep useful console output without noisy production logs.
    if (!isProduction) {
        // eslint-disable-next-line no-console
        console.error(error, context);
    }
};


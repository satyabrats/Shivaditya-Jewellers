/**
 * Shivaditya Jewellers - Application Configuration
 *
 * Centralized configuration for the frontend application.
 * This file is intentionally framework-independent so it can be reused by
 * HTML, Vanilla JavaScript modules, future Node.js integrations, and API-ready
 * frontend features without introducing build-tool requirements.
 */

/*=========================================
    CONSTANTS
=========================================*/

/**
 * Supported application environments.
 *
 * local       - Developer machine or direct static-file preview.
 * development - Shared development/staging server.
 * production  - Live customer-facing website.
 */
const ENVIRONMENTS = Object.freeze({
    LOCAL: 'local',
    DEVELOPMENT: 'development',
    PRODUCTION: 'production',
});

/**
 * Environment-specific API base URLs.
 *
 * The static site can safely use the local value now.
 * Future Express.js APIs should expose versioned endpoints under /api/v1.
 */
const API_BASE_URLS = Object.freeze({
    [ENVIRONMENTS.LOCAL]: 'http://localhost:3000/api/v1',
    [ENVIRONMENTS.DEVELOPMENT]: 'https://dev-api.shivadityajewellers.com/api/v1',
    [ENVIRONMENTS.PRODUCTION]: 'https://api.shivadityajewellers.com/api/v1',
});

/**
 * Shared API endpoint paths.
 *
 * Feature modules should import these keys instead of hardcoding URL strings.
 * This keeps product, wishlist, cart, order, and gold-rate logic API-ready.
 */
const API_ENDPOINTS = Object.freeze({
    AUTH: '/auth',
    USERS: '/users',
    PRODUCTS: '/products',
    CATEGORIES: '/categories',
    WISHLIST: '/wishlist',
    CART: '/cart',
    ORDERS: '/orders',
    GOLD_RATES: '/gold-rates',
    CONTACT_ENQUIRIES: '/contact-enquiries',
    WHATSAPP_ENQUIRIES: '/whatsapp-enquiries',
});

/**
 * Supported currency codes.
 */
const CURRENCIES = Object.freeze({
    INR: 'INR',
});

/**
 * Supported locale identifiers.
 */
const LOCALES = Object.freeze({
    INDIA_ENGLISH: 'en-IN',
});

/**
 * Supported UI themes.
 */
const THEMES = Object.freeze({
    LIGHT: 'light',
    DARK: 'dark',
});

/*=========================================
    VARIABLES
=========================================*/

/**
 * Determines the active runtime environment.
 *
 * In a future Node.js-rendered frontend, this value can be injected from the
 * server. For the current static frontend, hostname detection keeps deployment
 * behavior predictable without exposing secrets.
 */
const currentEnvironment = (() => {
    const hostname = window.location.hostname;

    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '') {
        return ENVIRONMENTS.LOCAL;
    }

    if (hostname.includes('dev') || hostname.includes('staging')) {
        return ENVIRONMENTS.DEVELOPMENT;
    }

    return ENVIRONMENTS.PRODUCTION;
})();

/*=========================================
    INITIALIZATION
=========================================*/

/**
 * Global immutable application configuration.
 *
 * Keep sensitive values such as private API keys, database credentials, JWT
 * secrets, SMTP passwords, and service-account credentials out of this file.
 */
const CONFIG = Object.freeze({
    ENV: Object.freeze({
        CURRENT: currentEnvironment,
        IS_LOCAL: currentEnvironment === ENVIRONMENTS.LOCAL,
        IS_DEVELOPMENT: currentEnvironment === ENVIRONMENTS.DEVELOPMENT,
        IS_PRODUCTION: currentEnvironment === ENVIRONMENTS.PRODUCTION,
    }),

    API: Object.freeze({
        BASE_URL: API_BASE_URLS[currentEnvironment],
        VERSION: 'v1',
        TIMEOUT_MS: 15000,
        RETRY_ATTEMPTS: 2,
        ENDPOINTS: API_ENDPOINTS,
        HEADERS: Object.freeze({
            ACCEPT: 'application/json',
            CONTENT_TYPE: 'application/json',
        }),
    }),

    APP: Object.freeze({
        NAME: 'Shivaditya Jewellers',
        LEGAL_NAME: 'Shivaditya Jewellers',
        TAGLINE: 'Timeless Jewellery, Trusted Craftsmanship',
        DESCRIPTION: 'A production-ready jewellery platform for product discovery, enquiries, wishlist, cart, orders, and future mobile app integration.',
        VERSION: '1.0.0',
        WEBSITE_URL: 'https://www.shivadityajewellers.com',
        DEFAULT_PAGE_TITLE: 'Shivaditya Jewellers',
    }),

    CONTACT: Object.freeze({
        PHONE_PRIMARY: '+91XXXXXXXXXX',
        PHONE_SECONDARY: '',
        WHATSAPP_NUMBER: '+91XXXXXXXXXX',
        EMAIL_PRIMARY: 'info@shivadityajewellers.com',
        EMAIL_SUPPORT: 'support@shivadityajewellers.com',
        ADDRESS_LINE_1: 'Shivaditya Jewellers',
        ADDRESS_LINE_2: 'Your Store Address',
        CITY: 'Your City',
        STATE: 'Your State',
        POSTAL_CODE: '000000',
        COUNTRY: 'India',
        GOOGLE_MAPS_URL: '',
        BUSINESS_HOURS: Object.freeze({
            WEEKDAYS: '10:00 AM - 8:00 PM',
            SUNDAY: '10:00 AM - 6:00 PM',
        }),
    }),

    SOCIAL: Object.freeze({
        FACEBOOK: '',
        INSTAGRAM: '',
        YOUTUBE: '',
        WHATSAPP: 'https://wa.me/91XXXXXXXXXX',
        GOOGLE_BUSINESS: '',
    }),

    CURRENCY: Object.freeze({
        CODE: CURRENCIES.INR,
        SYMBOL: '₹',
        DECIMAL_PLACES: 2,
        DISPLAY_LOCALE: LOCALES.INDIA_ENGLISH,
    }),

    LOCALE: Object.freeze({
        DEFAULT: LOCALES.INDIA_ENGLISH,
        TIMEZONE: 'Asia/Kolkata',
        DATE_FORMAT: 'dd/MM/yyyy',
        TIME_FORMAT: 'hh:mm a',
    }),

    THEME: Object.freeze({
        DEFAULT: THEMES.LIGHT,
        STORAGE_KEY: 'shivaditya_theme',
        ENABLE_DARK_MODE: false,
        COLORS: Object.freeze({
            PRIMARY: '#8B5A2B',
            SECONDARY: '#D4AF37',
            ACCENT: '#B8860B',
            TEXT: '#1F1F1F',
            BACKGROUND: '#FFFFFF',
        }),
    }),

    FIREBASE: Object.freeze({
        ENABLED: false,
        CONFIG: Object.freeze({
            API_KEY: '',
            AUTH_DOMAIN: '',
            PROJECT_ID: '',
            STORAGE_BUCKET: '',
            MESSAGING_SENDER_ID: '',
            APP_ID: '',
            MEASUREMENT_ID: '',
        }),
        FEATURES: Object.freeze({
            AUTH: false,
            ANALYTICS: false,
            CLOUD_MESSAGING: false,
            STORAGE: false,
        }),
    }),

    STORAGE_KEYS: Object.freeze({
        USER: 'shivaditya_user',
        AUTH_TOKEN: 'shivaditya_auth_token',
        WISHLIST: 'shivaditya_wishlist',
        CART: 'shivaditya_cart',
        RECENTLY_VIEWED: 'shivaditya_recently_viewed',
    }),

    FEATURES: Object.freeze({
        ENABLE_WISHLIST: true,
        ENABLE_CART: true,
        ENABLE_ORDERS: false,
        ENABLE_USER_ACCOUNTS: false,
        ENABLE_GOLD_RATE: true,
        ENABLE_PDF_GENERATION: false,
        ENABLE_WHATSAPP_INTEGRATION: true,
    }),
});

/*=========================================
    RENDER FUNCTIONS
=========================================*/

/**
 * No render functions are required in the configuration layer.
 * UI rendering must remain inside feature modules.
 */

/*=========================================
    UTILITIES
=========================================*/

/**
 * Builds a full API URL from a configured endpoint.
 *
 * @param {string} endpoint - API endpoint path from CONFIG.API.ENDPOINTS.
 * @returns {string} Fully qualified API URL.
 */
const getApiUrl = (endpoint) => `${CONFIG.API.BASE_URL}${endpoint}`;

/**
 * Checks whether a feature flag is enabled.
 *
 * @param {string} featureName - Feature key from CONFIG.FEATURES.
 * @returns {boolean} True when the feature is enabled.
 */
const isFeatureEnabled = (featureName) => Boolean(CONFIG.FEATURES[featureName]);

/*=========================================
    EVENTS
=========================================*/

/**
 * No DOM events are registered in the configuration layer.
 * Event listeners belong in page or feature-specific modules.
 */
window.API_ENDPOINTS = API_ENDPOINTS;
window.CONFIG = CONFIG;
window.CURRENCIES = CURRENCIES;
window.ENVIRONMENTS = ENVIRONMENTS;
window.LOCALES = LOCALES;
window.THEMES = THEMES;
window.getApiUrl = getApiUrl;
window.isFeatureEnabled = isFeatureEnabled;

/**
 * utils.js
 *
 * Contains shared utility functions used across different JavaScript modules.
 */

/**
 * Fetches JSON data from a given path.
 *
 * @param {string} path - Path to the JSON file.
 * @returns {Promise<any>}
 */
export async function fetchData(path) {
    try {
        const response = await fetch(path);

        if (!response.ok) {
            throw new Error(
                `HTTP error! status: ${response.status}`
            );
        }

        return await response.json();

    } catch (error) {
        console.error(
            `Error fetching data from ${path}:`,
            error
        );

        return [];
    }
}


// --------------------------------------------------
// Localization
// --------------------------------------------------

let translations = {};
let currentLanguage = 'en';


// --------------------------------------------------
// Get stored language
// --------------------------------------------------

export function getStoredLanguage() {
    return localStorage.getItem('language') || 'en';
}


// --------------------------------------------------
// Get current language
// --------------------------------------------------

export function getCurrentLanguage() {
    return currentLanguage;
}


// --------------------------------------------------
// Set stored language
// --------------------------------------------------

export function setStoredLanguage(lang) {

    const validLanguages = ['en', 'tr'];

    if (!validLanguages.includes(lang)) {
        lang = 'en';
    }

    localStorage.setItem('language', lang);
    currentLanguage = lang;
}


// --------------------------------------------------
// Load translations
// --------------------------------------------------

export async function loadTranslations(lang) {

    const validLanguages = ['en', 'tr'];

    if (!validLanguages.includes(lang)) {
        lang = 'en';
    }

    try {

        const response = await fetch(
            `content/locales/${lang}.json`
        );

        if (!response.ok) {
            throw new Error(
                `HTTP error: ${response.status}`
            );
        }

        translations = await response.json();
        currentLanguage = lang;

    } catch (error) {

        console.warn(
            `Could not load translations for "${lang}".`,
            error
        );

        if (lang !== 'en') {

            try {

                const fallbackResponse =
                    await fetch(
                        'content/locales/en.json'
                    );

                if (!fallbackResponse.ok) {
                    throw new Error(
                        `HTTP error: ${fallbackResponse.status}`
                    );
                }

                translations =
                    await fallbackResponse.json();

                currentLanguage = 'en';

            } catch (fallbackError) {

                console.error(
                    'Could not load English translations either:',
                    fallbackError
                );

                translations = {};
                currentLanguage = 'en';
            }

        } else {

            translations = {};
            currentLanguage = 'en';
        }
    }

    applyTranslations();
}


// --------------------------------------------------
// Apply static DOM translations
// --------------------------------------------------

export function applyTranslations() {

    if (typeof document === 'undefined') {
        return;
    }


    // Text content
    document
        .querySelectorAll('[data-i18n]')
        .forEach(element => {

            const key =
                element.getAttribute('data-i18n');

            if (!key) {
                return;
            }

            const translation =
                getTranslation(key);

            if (translation) {
                element.textContent =
                    translation;
            }
        });


    // aria-label
    document
        .querySelectorAll('[data-i18n-aria-label]')
        .forEach(element => {

            const key =
                element.getAttribute(
                    'data-i18n-aria-label'
                );

            if (!key) {
                return;
            }

            const translation =
                getTranslation(key);

            if (translation) {

                element.setAttribute(
                    'aria-label',
                    translation
                );
            }
        });


    // alt
    document
        .querySelectorAll('[data-i18n-alt]')
        .forEach(element => {

            const key =
                element.getAttribute(
                    'data-i18n-alt'
                );

            if (!key) {
                return;
            }

            const translation =
                getTranslation(key);

            if (translation) {

                element.setAttribute(
                    'alt',
                    translation
                );
            }
        });


    // placeholder
    document
        .querySelectorAll('[data-i18n-placeholder]')
        .forEach(element => {

            const key =
                element.getAttribute(
                    'data-i18n-placeholder'
                );

            if (!key) {
                return;
            }

            const translation =
                getTranslation(key);

            if (translation) {

                element.setAttribute(
                    'placeholder',
                    translation
                );
            }
        });


    // title
    document
        .querySelectorAll('[data-i18n-title]')
        .forEach(element => {

            const key =
                element.getAttribute(
                    'data-i18n-title'
                );

            if (!key) {
                return;
            }

            const translation =
                getTranslation(key);

            if (translation) {

                element.setAttribute(
                    'title',
                    translation
                );
            }
        });


    // content
    document
        .querySelectorAll('[data-i18n-content]')
        .forEach(element => {

            const key =
                element.getAttribute(
                    'data-i18n-content'
                );

            if (!key) {
                return;
            }

            const translation =
                getTranslation(key);

            if (translation) {

                element.setAttribute(
                    'content',
                    translation
                );
            }
        });
}


// --------------------------------------------------
// Change language
// --------------------------------------------------

export async function changeLanguage(lang) {

    setStoredLanguage(lang);

    await loadTranslations(lang);

    if (document.documentElement) {

        document.documentElement.lang =
            currentLanguage;
    }

    applyTranslations();

    document.dispatchEvent(
        new CustomEvent(
            'languageChanged',
            {
                detail: {
                    language: currentLanguage
                }
            }
        )
    );
}


// --------------------------------------------------
// Get translation
// --------------------------------------------------

export function getTranslation(
    key,
    fallbackText = ''
) {

    let value = translations;

    const parts =
        key.split('.');

    for (const part of parts) {

        if (
            value &&
            typeof value === 'object' &&
            Object.prototype.hasOwnProperty.call(
                value,
                part
            )
        ) {

            value = value[part];

        } else {

            return fallbackText;
        }
    }

    return typeof value === 'string'
        ? value
        : fallbackText;
}


// --------------------------------------------------
// Initialize language
// --------------------------------------------------

currentLanguage =
    getStoredLanguage();


// --------------------------------------------------
// Automatically apply static translations
// --------------------------------------------------

if (typeof document !== 'undefined') {

    if (
        document.readyState ===
        'loading'
    ) {

        document.addEventListener(
            'DOMContentLoaded',
            () => {
                applyTranslations();
            }
        );

    } else {

        applyTranslations();
    }


    document.addEventListener(
        'languageChanged',
        () => {
            applyTranslations();
        }
    );
}
import defaultTheme from 'tailwindcss/defaultTheme';

/**
 * Shared palette for the public pages and Site Work.
 */
/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/**/*.blade.php',
        './resources/**/*.js',
        './resources/**/*.tsx',
        './resources/**/*.ts',
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"DM Sans"', ...defaultTheme.fontFamily.sans],
                display: ['Manrope', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                ink: '#112439',
                muted: '#526272',
                signal: '#92510f',
                blue: {
                    DEFAULT: '#205c83',
                    dark: '#16415f',
                    tint: '#e7eff4',
                },
                night: {
                    DEFAULT: '#102438',
                    800: '#1a344b',
                    700: '#27435b',
                },
                paper: {
                    DEFAULT: '#f4f6f7',
                    2: '#e7eff4',
                },
                brand: {
                    600: '#eef2f4',
                    700: '#dce6ed',
                    800: '#e7eff4',
                    900: '#ffffff',
                    950: '#f4f6f7',
                },
                accent: {
                    DEFAULT: '#ffc478',
                    light: '#ffdab0',
                    dark: '#efa951',
                },
            },
        },
    },
    plugins: [],
};

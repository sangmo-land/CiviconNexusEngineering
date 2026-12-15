import defaultTheme from 'tailwindcss/defaultTheme';

/**
 * Colours come from the Civicon logo (blue #1f6fd1, orange #f59e1b) on a warm
 * paper ground. The CSS custom properties in resources/css/app.css are the source
 * of truth; these names expose them to Tailwind utilities.
 *
 * `brand-*`, `accent`, `signal` and `font-display` are kept for the internal
 * Site Work pages, which are written with utility classes.
 */
/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './resources/**/*.blade.php',
        './resources/**/*.tsx',
        './resources/**/*.ts',
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Barlow', ...defaultTheme.fontFamily.sans],
                display: ['"Barlow Condensed"', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                paper: { DEFAULT: '#f6f4ef', 2: '#ece8df' },
                ink: '#1d1a1b',
                muted: '#5f5a57',
                line: '#d9d4c9',
                blue: { DEFAULT: '#1f6fd1', ink: '#1a5cae', tint: '#e6eef9' },
                orange: { DEFAULT: '#f59e1b', ink: '#a85f00' },
                signal: '#a85f00',
                accent: { DEFAULT: '#f59e1b', light: '#fcd9a0', dark: '#d98505' },
                brand: {
                    700: '#d9d4c9',
                    800: '#ece8df',
                    900: '#ffffff',
                    950: '#f6f4ef',
                },
            },
        },
    },
    plugins: [],
};

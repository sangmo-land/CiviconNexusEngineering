import defaultTheme from 'tailwindcss/defaultTheme';

/**
 * Colours come from the Civicon logo (blue #1f6fd1, orange #f59e1b) with ink,
 * white and light grey for the "day" sections and near-black for the "night"
 * sections. The CSS custom properties in resources/css/app.css are the source of
 * truth; these names expose them to Tailwind utilities.
 *
 * `brand-*`, `accent`, `signal`, `paper` and `font-display` are kept for the
 * internal Site Work pages, which are written with utility classes.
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
                sans: ['"Plus Jakarta Sans"', ...defaultTheme.fontFamily.sans],
                display: ['"Cormorant Garamond"', ...defaultTheme.fontFamily.serif],
            },
            colors: {
                paper: { DEFAULT: '#f5f7fa', 2: '#e6e9ef' },
                ink: '#101828',
                muted: '#5b6473',
                line: '#e6e9ef',
                night: '#0c0d0f',
                blue: { DEFAULT: '#1f6fd1', ink: '#1858a8', tint: '#eaf2fc' },
                orange: { DEFAULT: '#f59e1b', ink: '#9a5a07' },
                signal: '#9a5a07',
                accent: { DEFAULT: '#f59e1b', light: '#fcd9a0', dark: '#d98505' },
                brand: {
                    700: '#d5dae3',
                    800: '#e6e9ef',
                    900: '#ffffff',
                    950: '#f5f7fa',
                },
            },
        },
    },
    plugins: [],
};

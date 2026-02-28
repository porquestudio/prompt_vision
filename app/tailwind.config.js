/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'gv-dark': '#0a0a0a',
                'gv-card': '#1a1a1a',
                'gv-card-hover': '#2a2a2a',
                'gv-accent': '#ff007f',
            }
        },
    },
    plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                neon: {
                    cyan: '#00f7ff',
                    purple: '#bc13fe',
                    green: '#0aff0a',
                    red: '#ff003c',
                    bg: '#0a0a0f', // Dark background
                    surface: 'rgba(255, 255, 255, 0.05)', // Glassmorphism
                },
            },
            animation: {
                'glow-pulse': 'glow-pulse 2s infinite',
                'border-flow': 'border-flow 3s linear infinite',
            },
            keyframes: {
                'glow-pulse': {
                    '0%, 100%': { boxShadow: '0 0 10px #00f7ff, 0 0 20px #00f7ff' },
                    '50%': { boxShadow: '0 0 20px #bc13fe, 0 0 40px #bc13fe' },
                },
                'border-flow': {
                    '0%': { backgroundPosition: '0% 50%' },
                    '100%': { backgroundPosition: '100% 50%' },
                }
            },
        },
    },
    plugins: [],
}

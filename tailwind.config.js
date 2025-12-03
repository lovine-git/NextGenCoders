/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./pages/**/*.html",
        "./js/**/*.js",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#6c63ff',
                success: '#00bf8e',
                warning: '#f7c94b',
                danger: '#f75842',
                'danger-variant': 'rgba(247, 88, 66, 0.4)',
                'bg': '#2B2D42',
                'bg1': '#2e3267',
                'bg2': '#424890',
            },
            fontFamily: {
                montserrat: ['Montserrat', 'sans-serif'],
            },
        },
    },
    plugins: [],
}

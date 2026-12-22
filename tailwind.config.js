/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--bg-deep)",
                primary: "var(--bg-primary)",
                secondary: "var(--bg-secondary)",
                interactive: "var(--interactive)",
                accent: "var(--accent)",
                text: "var(--text-light)",
            },
            fontFamily: {
                sans: ["var(--font-body)"],
            }
        },
    },
    plugins: [],
}

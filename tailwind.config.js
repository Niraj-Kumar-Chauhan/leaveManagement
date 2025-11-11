/** @type {import('tailwindcss').Config} */
export default {
	darkMode: 'class',
	content: ["./index.html", "./src/**/*.{js,jsx}"],
	theme: {
		extend: {
			boxShadow: {
				card: "0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -2px rgba(0,0,0,0.05)",
			},
		},
	},
	plugins: [],
}



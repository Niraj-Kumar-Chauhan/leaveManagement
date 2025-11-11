import { useTheme } from '../hooks/useTheme.js'

export default function ThemeToggle({ compact = false }) {
	const { theme, setLight, setDark, toggle } = useTheme()
	if (compact) {
		return (
			<button
				type="button"
				className="icon-btn"
				title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
				onClick={toggle}
			>
				{theme === 'dark' ? '🌞' : '🌙'}
			</button>
		)
	}
	return (
		<div className="flex items-center gap-2">
			<button
				className={`btn ${theme === 'light' ? 'btn-primary' : 'btn-secondary'}`}
				onClick={setLight}
				type="button"
			>
				Light
			</button>
			<button
				className={`btn ${theme === 'dark' ? 'btn-primary' : 'btn-secondary'}`}
				onClick={setDark}
				type="button"
			>
				Dark
			</button>
		</div>
	)
}



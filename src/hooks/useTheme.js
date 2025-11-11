import { useCallback, useEffect, useState } from 'react'

export function useTheme() {
	const [theme, setTheme] = useState('light')

	useEffect(() => {
		try {
			const stored = localStorage.getItem('theme')
			if (stored === 'dark' || stored === 'light') {
				setTheme(stored)
			} else {
				const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
				setTheme(prefersDark ? 'dark' : 'light')
			}
		} catch {}
	}, [])

	const apply = useCallback((t) => {
		try {
			if (t === 'dark') {
				document.documentElement.classList.add('dark')
			} else {
				document.documentElement.classList.remove('dark')
			}
			localStorage.setItem('theme', t)
			setTheme(t)
		} catch {}
	}, [])

	const setLight = useCallback(() => apply('light'), [apply])
	const setDark = useCallback(() => apply('dark'), [apply])
	const toggle = useCallback(() => apply(theme === 'dark' ? 'light' : 'dark'), [apply, theme])

	return { theme, setTheme: apply, setLight, setDark, toggle }
}



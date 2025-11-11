import { useEffect, useState } from 'react'
import ThemeToggle from '../components/ThemeToggle.jsx'

export default function Settings() {
	const [notifications, setNotifications] = useState(true)
	const [compact, setCompact] = useState(false)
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

	useEffect(() => {
		try {
			if (theme === 'dark') {
				document.documentElement.classList.add('dark')
			} else {
				document.documentElement.classList.remove('dark')
			}
			localStorage.setItem('theme', theme)
		} catch {}
	}, [theme])

	return (
		<div className="card p-6 max-w-2xl">
			<h2 className="text-lg font-semibold mb-4">Settings</h2>
			<div className="space-y-4">
				<div className="flex items-center justify-between p-3 rounded-lg border">
					<div>
						<div className="font-medium">Theme</div>
						<div className="text-xs text-slate-500">Switch between light and dark mode.</div>
					</div>
					<ThemeToggle />
				</div>
				<label className="flex items-center justify-between p-3 rounded-lg border">
					<div>
						<div className="font-medium">Email notifications</div>
						<div className="text-xs text-slate-500">Receive updates for approvals and status changes.</div>
					</div>
					<input type="checkbox" checked={notifications} onChange={() => setNotifications((v) => !v)} />
				</label>
				<label className="flex items-center justify-between p-3 rounded-lg border">
					<div>
						<div className="font-medium">Compact layout</div>
						<div className="text-xs text-slate-500">Reduce paddings and spacing for dense content.</div>
					</div>
					<input type="checkbox" checked={compact} onChange={() => setCompact((v) => !v)} />
				</label>
				<div className="pt-2">
					<button className="btn btn-primary">Save changes</button>
				</div>
			</div>
		</div>
	)
}



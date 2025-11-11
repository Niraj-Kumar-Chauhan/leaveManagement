import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import logoUrl from '../../assets/banner.svg'
import { logout } from '../../store/slices/authSlice.js'
import ThemeToggle from '../ThemeToggle.jsx'

export default function Header() {
	const user = useSelector((s) => s.auth.user)
	const location = useLocation()
	const navigate = useNavigate()
	const dispatch = useDispatch()
	const [open, setOpen] = useState(false)
	const menuRef = useRef(null)
	const btnRef = useRef(null)

	useEffect(() => {
		function onDocClick(e) {
			if (!open) return
			if (menuRef.current && !menuRef.current.contains(e.target) && btnRef.current && !btnRef.current.contains(e.target)) {
				setOpen(false)
			}
		}
		document.addEventListener('mousedown', onDocClick)
		return () => document.removeEventListener('mousedown', onDocClick)
	}, [open])

	return (
		<header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b dark:supports-[backdrop-filter]:bg-slate-800/70 dark:bg-slate-800/90 dark:border-slate-700">
			<div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-4">
				<Link to="/" className="flex items-center gap-2">
					<img src={logoUrl} alt="LMS" className="h-8 w-8" />
					<span className="font-bold text-slate-800">Leave Manager</span>
				</Link>
				<div className="hidden md:flex flex-1">
					<div className="w-full max-w-xl relative">
						<input
							className="w-full rounded-lg border pl-10 pr-3 py-2 outline-none focus:ring-2 focus:ring-sky-300 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100 dark:placeholder-slate-300 dark:focus:ring-sky-500"
							placeholder="Search pages…"
						/>
						<span className="absolute left-3 top-2.5 text-slate-400">⌕</span>
					</div>
				</div>
				<nav className="hidden sm:flex items-center gap-2">
					<Link to="/apply" className="btn btn-primary">Apply Leave</Link>
					<Link to="/my-leaves" className="btn btn-secondary">My Leaves</Link>
				</nav>
				<div className="ml-auto flex items-center gap-3 relative">
					<span className="pill">{user?.role}</span>
					<div className="icon-btn" title="Notifications">🔔</div>
					<button
						ref={btnRef}
						type="button"
						className="h-8 w-8 rounded-full bg-gradient-to-br from-sky-400 to-emerald-400 text-white grid place-items-center text-sm font-semibold ring-2 ring-white shadow"
						aria-haspopup="menu"
						aria-expanded={open}
						onClick={() => setOpen((v) => !v)}
						title="Profile"
					>
						{(user?.name || 'U').slice(0,1).toUpperCase()}
					</button>
					{open && (
						<div
							ref={menuRef}
							role="menu"
							className="absolute right-0 top-12 w-64 card p-3 bg-white/95 backdrop-blur"
						>
							<div className="flex items-center gap-3 p-2">
								<div className="h-10 w-10 rounded-full bg-gradient-to-br from-sky-400 to-emerald-400 text-white grid place-items-center text-sm font-semibold">
									{(user?.name || 'U').slice(0,1).toUpperCase()}
								</div>
								<div>
									<div className="font-semibold">{user?.name}</div>
									<div className="text-xs text-slate-500">{user?.email}</div>
								</div>
							</div>
							<div className="my-2 h-px bg-slate-100" />
							<ul className="text-sm">
								<li>
									<Link to="/profile" className="block px-3 py-2 rounded hover:bg-slate-50" onClick={() => setOpen(false)}>Profile</Link>
								</li>
								<li>
									<Link to="/settings" className="block px-3 py-2 rounded hover:bg-slate-50" onClick={() => setOpen(false)}>Settings</Link>
								</li>
								<li className="px-3 py-2">
									<div className="text-xs text-slate-500 mb-1">Theme</div>
									<ThemeToggle compact />
								</li>
								<li>
									<button
										className="w-full text-left px-3 py-2 rounded hover:bg-slate-50 text-rose-600"
										onClick={() => { setOpen(false); dispatch(logout()); navigate('/login') }}
									>
										Logout
									</button>
								</li>
							</ul>
						</div>
					)}
				</div>
			</div>
			<div className="bg-gradient-to-r from-sky-50 to-emerald-50 border-t dark:from-slate-800 dark:to-slate-800 dark:border-slate-700">
				<div className="mx-auto max-w-7xl px-4 py-2 text-xs text-slate-600 dark:text-slate-300">
					You are here: <span className="font-medium">{location.pathname || '/'}</span>
				</div>
			</div>
		</header>
	)
}



import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../store/slices/authSlice.js'
import logoUrl from '../../assets/banner.svg'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function AppLayout() {
	const user = useSelector((s) => s.auth.user)
	const navigate = useNavigate()
	const dispatch = useDispatch()

	return (
		<div className="min-h-screen grid lg:grid-cols-[240px_1fr] bg-gradient-to-br from-sky-50 to-emerald-50 dark:from-slate-900 dark:to-slate-900">
			<aside className="bg-white/90 backdrop-blur border-r dark:bg-slate-800/90 dark:border-slate-700">
				<div className="p-4 flex items-center gap-2 border-b">
					<img src={logoUrl} alt="LMS" className="h-8 w-8" />
					<div className="font-semibold">Navigation</div>
				</div>
				<nav className="px-2 py-3 space-y-1 text-sm">
					<NavLink to="/" end className={({ isActive }) => `block px-3 py-2 rounded-lg transition ${isActive ? 'bg-sky-100 text-sky-700 ring-1 ring-sky-200 dark:bg-slate-700 dark:text-slate-100 dark:ring-slate-700' : 'hover:bg-gray-100 dark:hover:bg-slate-700'}`}>Dashboard</NavLink>
					<NavLink to="/apply" className={({ isActive }) => `block px-3 py-2 rounded-lg transition ${isActive ? 'bg-sky-100 text-sky-700 ring-1 ring-sky-200 dark:bg-slate-700 dark:text-slate-100 dark:ring-slate-700' : 'hover:bg-gray-100 dark:hover:bg-slate-700'}`}>Apply Leave</NavLink>
					<NavLink to="/my-leaves" className={({ isActive }) => `block px-3 py-2 rounded-lg transition ${isActive ? 'bg-sky-100 text-sky-700 ring-1 ring-sky-200 dark:bg-slate-700 dark:text-slate-100 dark:ring-slate-700' : 'hover:bg-gray-100 dark:hover:bg-slate-700'}`}>My Leaves</NavLink>
					{user?.role === 'admin' && (
						<>
							<div className="px-3 pt-4 text-xs font-semibold text-gray-500">Admin</div>
							<NavLink to="/admin/approvals" className={({ isActive }) => `block px-3 py-2 rounded-lg transition ${isActive ? 'bg-sky-100 text-sky-700 ring-1 ring-sky-200 dark:bg-slate-700 dark:text-slate-100 dark:ring-slate-700' : 'hover:bg-gray-100 dark:hover:bg-slate-700'}`}>Approvals</NavLink>
							<NavLink to="/admin/employees" className={({ isActive }) => `block px-3 py-2 rounded-lg transition ${isActive ? 'bg-sky-100 text-sky-700 ring-1 ring-sky-200 dark:bg-slate-700 dark:text-slate-100 dark:ring-slate-700' : 'hover:bg-gray-100 dark:hover:bg-slate-700'}`}>Employees</NavLink>
						</>
					)}
				</nav>
			</aside>
			<main className="min-h-screen flex flex-col">
				<Header />
				<div className="flex-1">
					<div className="mx-auto max-w-7xl p-4 lg:p-8 space-y-6">
						<div className="card p-5 bg-white/90 backdrop-blur dark:bg-slate-800/90">
							<div className="flex items-center justify-between">
								<div>
									<div className="text-sm text-gray-500">Welcome back</div>
									<div className="font-semibold">{user?.name}</div>
								</div>
								<div className="flex items-center gap-3">
									<button className="btn btn-secondary" onClick={() => { dispatch(logout()); navigate('/login') }}>Logout</button>
								</div>
							</div>
						</div>
						<Outlet />
					</div>
				</div>
				<Footer />
			</main>
		</div>
	)
}



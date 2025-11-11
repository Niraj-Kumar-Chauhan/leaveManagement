import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import AppLayout from './components/layout/AppLayout.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ApplyLeave from './pages/ApplyLeave.jsx'
import MyLeaves from './pages/MyLeaves.jsx'
import Approvals from './pages/admin/Approvals.jsx'
import Employees from './pages/admin/Employees.jsx'
import Profile from './pages/Profile.jsx'
import Settings from './pages/Settings.jsx'
import Remaining from './pages/details/Remaining.jsx'
import Used from './pages/details/Used.jsx'
import Pending from './pages/details/Pending.jsx'

function PrivateRoute({ children, roles }) {
	const user = useSelector((s) => s.auth.user)
	if (!user) return <Navigate to="/login" replace />
	if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
	return children
}

export default function App() {
	return (
		<Routes>
			<Route path="/login" element={<Login />} />
			<Route
				path="/"
				element={
					<PrivateRoute>
						<AppLayout />
					</PrivateRoute>
				}
			>
				<Route index element={<Dashboard />} />
				<Route path="apply" element={<ApplyLeave />} />
				<Route path="my-leaves" element={<MyLeaves />} />
				<Route path="profile" element={<Profile />} />
				<Route path="settings" element={<Settings />} />
				<Route path="details/remaining" element={<Remaining />} />
				<Route path="details/used" element={<Used />} />
				<Route path="details/pending" element={<Pending />} />
				<Route
					path="admin/approvals"
					element={
						<PrivateRoute roles={['admin']}>
							<Approvals />
						</PrivateRoute>
					}
				/>
				<Route
					path="admin/employees"
					element={
						<PrivateRoute roles={['admin']}>
							<Employees />
						</PrivateRoute>
					}
				/>
			</Route>
			<Route path="*" element={<Navigate to="/" replace />} />
		</Routes>
	)
}



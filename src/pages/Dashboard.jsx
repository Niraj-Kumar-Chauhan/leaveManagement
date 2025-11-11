import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

export default function Dashboard() {
	const { stats, pendingApprovals } = useSelector((s) => s.leaves)
	const user = useSelector((s) => s.auth.user)

	return (
		<div className="grid gap-6 md:grid-cols-3">
			<Link to="/details/remaining" className="card p-6 hover:shadow-lg transition ring-1 ring-transparent hover:ring-sky-200" aria-label="View remaining leaves details">
				<div className="text-sm text-gray-500">Remaining Leaves</div>
				<div className="text-3xl font-bold">{stats.remaining}</div>
			</Link>
			<Link to="/details/used" className="card p-6 hover:shadow-lg transition ring-1 ring-transparent hover:ring-sky-200" aria-label="View used leaves details">
				<div className="text-sm text-gray-500">Used Leaves</div>
				<div className="text-3xl font-bold">{stats.used}</div>
			</Link>
			<Link to="/details/pending" className="card p-6 hover:shadow-lg transition ring-1 ring-transparent hover:ring-sky-200" aria-label="View pending approvals details">
				<div className="text-sm text-gray-500">Pending Approvals</div>
				<div className="text-3xl font-bold">{pendingApprovals.length}</div>
			</Link>

			<div className="md:col-span-3 card p-6">
				<div className="flex items-center justify-between">
					<h2 className="text-lg font-semibold">Hello, {user?.name}</h2>
					<span className="text-xs text-gray-500">Role: {user?.role}</span>
				</div>
				<p className="text-gray-600 mt-2">
					Use the sidebar to apply for leave, review your history, and manage approvals if you are an admin.
				</p>
			</div>
		</div>
	)
}



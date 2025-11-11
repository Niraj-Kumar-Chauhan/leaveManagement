import { useSelector } from 'react-redux'

export default function Profile() {
	const user = useSelector((s) => s.auth.user)

	return (
		<div className="grid gap-6 md:grid-cols-3">
			<div className="card p-6">
				<div className="h-16 w-16 rounded-full bg-gradient-to-br from-sky-400 to-emerald-400 text-white grid place-items-center text-2xl font-semibold">
					{(user?.name || 'U').slice(0,1).toUpperCase()}
				</div>
				<div className="mt-4">
					<div className="text-xs text-slate-500">Name</div>
					<div className="font-semibold">{user?.name}</div>
				</div>
				<div className="mt-3">
					<div className="text-xs text-slate-500">Email</div>
					<div className="font-semibold">{user?.email}</div>
				</div>
				<div className="mt-3">
					<div className="text-xs text-slate-500">Role</div>
					<div className="pill inline-block">{user?.role}</div>
				</div>
			</div>
			<div className="md:col-span-2 card p-6">
				<h2 className="text-lg font-semibold mb-4">About</h2>
				<p className="text-slate-600">
					This is your profile overview. In a real app, you could edit personal details,
					upload an avatar, and manage security settings here.
				</p>
			</div>
		</div>
	)
}



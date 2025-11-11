import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginSuccess } from '../store/slices/authSlice.js'
import banner from '../assets/banner.svg'

export default function Login() {
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [role, setRole] = useState('employee')
	const [name, setName] = useState('')

	function onSubmit(e) {
		e.preventDefault()
		dispatch(loginSuccess({ email, name: name || email.split('@')[0], role }))
		navigate('/')
	}

	return (
		<div className="min-h-screen grid lg:grid-cols-2">
			<div className="hidden lg:block">
				<img src={banner} className="w-full h-full object-cover" alt="Office" />
			</div>
			<div className="flex items-center justify-center p-6">
				<form onSubmit={onSubmit} className="card w-full max-w-md p-6 space-y-4">
					<div>
						<div className="text-sm text-gray-500">Welcome to</div>
						<h1 className="text-2xl font-bold">Leave Management</h1>
					</div>
					<div className="space-y-2">
						<label className="text-sm">Name</label>
						<input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-md border p-2" placeholder="Your name" />
					</div>
					<div className="space-y-2">
						<label className="text-sm">Email</label>
						<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-md border p-2" placeholder="you@example.com" required />
					</div>
					<div className="space-y-2">
						<label className="text-sm">Password</label>
						<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-md border p-2" placeholder="••••••••" required />
					</div>
					<div className="space-y-2">
						<label className="text-sm">Role</label>
						<select value={role} onChange={(e) => setRole(e.target.value)} className="w-full rounded-md border p-2">
							<option value="employee">Employee</option>
							<option value="admin">Admin</option>
						</select>
					</div>
					<button type="submit" className="btn btn-primary w-full">Sign in</button>
				</form>
			</div>
		</div>
	)
}



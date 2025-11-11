import { useDispatch, useSelector } from 'react-redux'
import { addEmployee, removeEmployee } from '../../store/slices/employeesSlice.js'
import { useState } from 'react'

export default function Employees() {
	const employees = useSelector((s) => s.employees.list)
	const dispatch = useDispatch()
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')

	function add(e) {
		e.preventDefault()
		if (!name || !email) return
		dispatch(addEmployee({ name, email }))
		setName(''); setEmail('')
	}

	return (
		<div className="grid gap-6 md:grid-cols-2">
			<div className="card p-6">
				<h2 className="text-lg font-semibold mb-4">Employees</h2>
				<ul className="divide-y">
					{employees.map((e) => (
						<li key={e.id} className="py-3 flex items-center justify-between">
							<div>
								<div className="font-medium">{e.name}</div>
								<div className="text-xs text-gray-500">{e.email}</div>
							</div>
							<button className="btn btn-secondary" onClick={() => dispatch(removeEmployee(e.id))}>Remove</button>
						</li>
					))}
				</ul>
			</div>
			<div className="card p-6">
				<h2 className="text-lg font-semibold mb-4">Add Employee</h2>
				<form onSubmit={add} className="space-y-3">
					<div className="space-y-1">
						<label className="text-sm">Name</label>
						<input className="w-full rounded-md border p-2" value={name} onChange={(e) => setName(e.target.value)} />
					</div>
					<div className="space-y-1">
						<label className="text-sm">Email</label>
						<input type="email" className="w-full rounded-md border p-2" value={email} onChange={(e) => setEmail(e.target.value)} />
					</div>
					<button className="btn btn-primary" type="submit">Add</button>
				</form>
			</div>
		</div>
	)
}



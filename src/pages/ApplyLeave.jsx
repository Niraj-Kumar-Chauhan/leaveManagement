import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { applyLeave } from '../store/slices/leavesSlice.js'

export default function ApplyLeave() {
	const dispatch = useDispatch()
	const user = useSelector((s) => s.auth.user)
	const [type, setType] = useState('Annual')
	const [reason, setReason] = useState('')
	const [daysInput, setDaysInput] = useState('1')

	const days = Math.max(0, Number.parseInt(daysInput || '0', 10) || 0)

	function onSubmit(e) {
		e.preventDefault()
		if (days <= 0) return
		dispatch(applyLeave({ userEmail: user.email, type, days, reason }))
		setReason('')
		setDaysInput('1')
		alert('Leave applied!')
	}

	return (
		<div className="card p-6 max-w-3xl">
			<h2 className="text-lg font-semibold mb-4">Apply for Leave</h2>
			<form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
				<div className="space-y-1">
					<label className="text-sm">Type</label>
					<select value={type} onChange={(e) => setType(e.target.value)} className="w-full rounded-md border p-2">
						<option>Annual</option>
						<option>Sick</option>
						<option>Casual</option>
						<option>Unpaid</option>
					</select>
				</div>
				<div className="space-y-1">
					<label className="text-sm">Number of days</label>
					<input
						type="number"
						inputMode="numeric"
						min="1"
						step="1"
						value={daysInput}
						onChange={(e) => {
							const v = e.target.value.replace(/[^0-9]/g, '')
							setDaysInput(v)
						}}
						className="w-full rounded-md border p-2"
						placeholder="e.g. 3"
						required
					/>
				</div>
				<div className="sm:col-span-2 space-y-1">
					<label className="text-sm">Reason</label>
					<textarea value={reason} onChange={(e) => setReason(e.target.value)} className="w-full rounded-md border p-2" rows="3" placeholder="Brief reason"></textarea>
				</div>
				<div className="sm:col-span-2 flex items-center justify-between">
					<div className="text-sm text-gray-600">Total days: <span className="font-semibold">{days}</span></div>
					<button className="btn btn-primary" type="submit" disabled={days <= 0}>Submit</button>
				</div>
			</form>
		</div>
	)
}



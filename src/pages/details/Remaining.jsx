import { useSelector } from 'react-redux'

export default function Remaining() {
	const { stats } = useSelector((s) => s.leaves)

	return (
		<div className="grid gap-6 md:grid-cols-2">
			<div className="card p-6">
				<div className="text-sm text-gray-500">Remaining Leaves</div>
				<div className="text-4xl font-bold">{stats.remaining}</div>
				<p className="text-gray-600 mt-3">
					These are the number of days you can still request this period.
				</p>
			</div>
			<div className="card p-6">
				<h3 className="font-semibold mb-2">How to increase remaining days</h3>
				<ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
					<li>Cancel unneeded requests that are still pending.</li>
					<li>Check with your manager for carry-over policy.</li>
					<li>Use Unpaid leave if you are out of balance.</li>
				</ul>
			</div>
		</div>
	)
}



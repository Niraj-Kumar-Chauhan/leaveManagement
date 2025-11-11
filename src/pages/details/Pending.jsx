import { useSelector } from 'react-redux'

export default function Pending() {
	const { myLeaves } = useSelector((s) => s.leaves)
	const pending = myLeaves.filter((l) => l.status === 'Pending')

	return (
		<div className="card p-6">
			<h2 className="text-lg font-semibold mb-4">Pending Approvals</h2>
			<div className="overflow-x-auto">
				<table className="w-full text-sm">
					<thead>
						<tr className="text-left text-gray-500">
							<th className="py-2">Type</th>
							<th className="py-2">Days</th>
							<th className="py-2">Status</th>
						</tr>
					</thead>
					<tbody>
						{pending.length === 0 && (
							<tr>
								<td colSpan="3" className="py-8 text-center text-gray-500">No pending requests</td>
							</tr>
						)}
						{pending.map((l) => (
							<tr key={l.id} className="border-t">
								<td className="py-2">{l.type}</td>
								<td className="py-2">{l.days}</td>
								<td className="py-2">
									<span className="px-2 py-1 rounded text-xs bg-amber-100 text-amber-700">Pending</span>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}



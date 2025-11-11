import { useDispatch, useSelector } from 'react-redux'
import { cancelLeave } from '../store/slices/leavesSlice.js'

export default function MyLeaves() {
	const { myLeaves } = useSelector((s) => s.leaves)
	const dispatch = useDispatch()

	return (
		<div className="card p-6">
			<h2 className="text-lg font-semibold mb-4">My Leaves</h2>
			<div className="overflow-x-auto">
				<table className="w-full text-sm">
					<thead>
						<tr className="text-left text-gray-500">
							<th className="py-2">Type</th>
							<th className="py-2">Days</th>
							<th className="py-2">Status</th>
							<th className="py-2"></th>
						</tr>
					</thead>
					<tbody>
						{myLeaves.length === 0 && (
							<tr>
								<td colSpan="4" className="py-8 text-center text-gray-500">No leaves yet</td>
							</tr>
						)}
						{myLeaves.map((l) => (
							<tr key={l.id} className="border-t">
								<td className="py-2">{l.type}</td>
								<td className="py-2">{l.days}</td>
								<td className="py-2">
									<span className={`px-2 py-1 rounded text-xs ${l.status === 'Approved' ? 'bg-green-100 text-green-700' : l.status === 'Rejected' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
										{l.status}
									</span>
								</td>
								<td className="py-2 text-right">
									<button className="btn btn-secondary" onClick={() => dispatch(cancelLeave(l.id))}>Cancel</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}



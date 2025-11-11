import { useDispatch, useSelector } from 'react-redux'
import { updateApproval } from '../../store/slices/leavesSlice.js'

export default function Approvals() {
	const { pendingApprovals } = useSelector((s) => s.leaves)
	const dispatch = useDispatch()

	return (
		<div className="card p-6">
			<h2 className="text-lg font-semibold mb-4">Pending Approvals</h2>
			<div className="overflow-x-auto">
				<table className="w-full text-sm">
					<thead>
						<tr className="text-left text-gray-500">
							<th className="py-2">Employee</th>
							<th className="py-2">Type</th>
							<th className="py-2">Days</th>
							<th className="py-2">Status</th>
							<th className="py-2"></th>
						</tr>
					</thead>
					<tbody>
						{pendingApprovals.length === 0 && (
							<tr>
								<td colSpan="5" className="py-8 text-center text-gray-500">Nothing to approve</td>
							</tr>
						)}
						{pendingApprovals.map((l) => (
							<tr key={l.id} className="border-t">
								<td className="py-2">{l.userEmail}</td>
								<td className="py-2">{l.type}</td>
								<td className="py-2">{l.days}</td>
								<td className="py-2">{l.status}</td>
								<td className="py-2 text-right space-x-2">
									<button className="btn btn-secondary" onClick={() => dispatch(updateApproval({ id: l.id, status: 'Rejected' }))}>Reject</button>
									<button className="btn btn-primary" onClick={() => dispatch(updateApproval({ id: l.id, status: 'Approved' }))}>Approve</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}



import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
	myLeaves: [],
	pendingApprovals: [],
	stats: { remaining: 18, used: 2 },
}

const leavesSlice = createSlice({
	name: 'leaves',
	initialState,
	reducers: {
		applyLeave: {
			reducer(state, action) {
				state.myLeaves.push(action.payload)
				state.stats.used += action.payload.days
				state.stats.remaining = Math.max(0, state.stats.remaining - action.payload.days)
				state.pendingApprovals.push({ ...action.payload, status: 'Pending' })
			},
			prepare(data) {
				return { payload: { id: nanoid(), status: 'Pending', ...data } }
			},
		},
		cancelLeave(state, action) {
			const id = action.payload
			state.myLeaves = state.myLeaves.filter((l) => l.id !== id)
			state.pendingApprovals = state.pendingApprovals.filter((l) => l.id !== id)
		},
		updateApproval(state, action) {
			const { id, status } = action.payload
			const item = state.pendingApprovals.find((l) => l.id === id)
			if (item) item.status = status
			const mine = state.myLeaves.find((l) => l.id === id)
			if (mine) mine.status = status
		},
	},
})

export const { applyLeave, cancelLeave, updateApproval } = leavesSlice.actions
export default leavesSlice.reducer



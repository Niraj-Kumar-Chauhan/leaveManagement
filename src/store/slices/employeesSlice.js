import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
	list: [
		{ id: 'e1', name: 'Alex Johnson', email: 'alex@example.com', role: 'employee' },
		{ id: 'e2', name: 'Priya Singh', email: 'priya@example.com', role: 'employee' },
		{ id: 'a1', name: 'Admin User', email: 'admin@example.com', role: 'admin' },
	],
}

const employeesSlice = createSlice({
	name: 'employees',
	initialState,
	reducers: {
		addEmployee: {
			reducer(state, action) {
				state.list.push(action.payload)
			},
			prepare(data) {
				return { payload: { id: nanoid(), role: 'employee', ...data } }
			},
		},
		removeEmployee(state, action) {
			state.list = state.list.filter((e) => e.id !== action.payload)
		},
	},
})

export const { addEmployee, removeEmployee } = employeesSlice.actions
export default employeesSlice.reducer



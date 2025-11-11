import { createSlice } from '@reduxjs/toolkit'

const saved = typeof window !== 'undefined' ? localStorage.getItem('lms_user') : null
const initialState = {
	user: saved ? JSON.parse(saved) : null,
}

const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		loginSuccess(state, action) {
			state.user = action.payload
			localStorage.setItem('lms_user', JSON.stringify(state.user))
		},
		logout(state) {
			state.user = null
			localStorage.removeItem('lms_user')
		},
	},
})

export const { loginSuccess, logout } = authSlice.actions
export default authSlice.reducer



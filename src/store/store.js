import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice.js'
import leavesReducer from './slices/leavesSlice.js'
import employeesReducer from './slices/employeesSlice.js'

export const store = configureStore({
	reducer: {
		auth: authReducer,
		leaves: leavesReducer,
		employees: employeesReducer,
	},
})



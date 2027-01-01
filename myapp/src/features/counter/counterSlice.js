import { createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'myCounter',
  initialState: {
    count: 0
  },
  reducers: {
    increment: state => {
      state.count = state.count + 1
      console.log('increment acttion call')
    },
    decrement: state => {
      state.count = state.count - 1
      console.log('decrement action call call')
    }
  }
})

export const { increment, decrement } = counterSlice.actions
export default counterSlice.reducer

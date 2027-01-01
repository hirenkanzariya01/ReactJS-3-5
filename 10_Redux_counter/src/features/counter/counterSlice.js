import { createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    count: 0
  },
  reducers: {
    increment: state => {
      state.count = state.count + 1
      console.log('Increment action is call')
    },
    decrement: state => {
      state.count = state.count - 1
      console.log('Decrement action is call ')
    },
    reset: state => {
      state.count = 0
      console.log('RESET')
    }
  }
})

export const { increment, decrement, reset } = counterSlice.actions
export default counterSlice.reducer

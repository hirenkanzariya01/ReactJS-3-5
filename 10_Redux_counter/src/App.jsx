import React from "react";
import store from "./app/store";
import { useSelector, useDispatch } from "react-redux";
import Product from "../componants/Product";
import { decrement, increment, reset } from "./features/counter/counterSlice";
function App() {

  const data = useSelector((state) => state.counter.count)
  const dispatch = useDispatch()

  console.log("mydata ", data)

  const count = 0
  return (

    <>
      <h1>Redux counter Application</h1>
      <h2>{data}</h2>

      <button onClick={() => { dispatch(increment()) }}> + </button>
      <button onClick={() => { dispatch(decrement()) }}> - </button>
      <button onClick={() => { dispatch(reset()) }}>Reset</button>

      {/* <Product /> */}
    </>
  )
}

export default App
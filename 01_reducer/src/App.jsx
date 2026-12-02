// import React, { useState } from "react"

// function App() {

//   // use state 
//   const [state, setstate] = useState(0)

//   return (
//     <div>
//       <h1>{state}</h1>
//       <button onClick={() => { setstate(state + 10) }}>+</button>
//       <button onClick={() => { setstate(state - 10) }}>-</button>
//     </div>
//   )

// }

// export default App



// ?  Reducer in React Js 
import React from "react";
import { useReducer } from "react";

function reducer(state, action) {
  if (action == "INCREMENT") {
    console.log('increment', state + 1)
    return state + 1
  }
  if (action == "DECREMENT") {
    console.log('decrement', state - 1)
    return state - 1
  }
  if (action == "XYZ") {
    return state + 10
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, 100)

  return (
    <div>
      <h1>{state}</h1>
      <button onClick={() => { dispatch('INCREMENT') }}>Increment 1</button>
      <button onClick={() => { dispatch("DECREMENT") }}>Decrement 1</button>
      <button onClick={() => { dispatch("XYZ") }}>+10</button>
    </div>
  )
}

export default App;
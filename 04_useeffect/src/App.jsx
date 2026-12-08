// ? useeffect 

// import React, { useEffect, useState } from "react";

// function App() {

//   const [count, setCount] = useState(0)
//   const [e, setE] = useState(true)

//   useEffect(() => {
//     console.log('useeffect is call ')
//   }, [count])



//   return (
//     <div>
//       <button onClick={() => { setCount(count + 1) }} >+1</button>
//       <button onClick={() => { setCount(count + 2) }}>+2</button>
//       <h1>{count}</h1>
//       <button onClick={() => { setE(!e) }}>call Effect</button>
//     </div>
//   )
// }

// export default App;


import React from "react";
import Form from "./componants/Form";

function App() {

  return (
    <>
      <Form />
    </>
  )
}

export default App;
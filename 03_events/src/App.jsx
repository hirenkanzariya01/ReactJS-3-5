import React from "react";
import Form from "./components/Form"
import UseState from "./components/UseState";

function App() {

  {/* Events in react js  */ }
  // ? onclick

  // const btn_click = () => {
  //   console.log('Button is click')
  // }

  // const data = (d) => {
  //   console.log(d)
  // }

  // function getName (e) {
  //   console.log(e.target.value)
  // }

  return (
    <div>
      {/* <button onClick={btn_click}>click me</button>
      <button onClick={()=>{data(1500)}}>get data</button> */}

      {/* <input type="text" placeholder="Enter Name " onChange={(event)=>{getName(event)}} /> */}

        {/* <Form /> */}

        <UseState /> 
    </div>
  )
}

export default App;
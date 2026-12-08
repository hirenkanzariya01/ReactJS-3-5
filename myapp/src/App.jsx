// import React, { useState } from "react";

// function App() {


//   //  todo work with array

//   // let class_a_name = ['Raju', 'Raghav', 'Vikash'];
//   // let class_b_name = ["sandip", 'Vijay']
//   // ? marge Two Array
//   // let name  = [...class_a_name, ...class_b_name]
//   // console.log(name)

//   // ? add Value in the array

//   // let new_name  = [...class_a_name, "Rohit", "Krunal"]
//   // console.log(new_name)

//   // todo object 
//   // let public_information = {
//   //   name: "nandan",
//   //   age: 18,
//   //   email: "nandan@gmail.com"
//   // }
//   // let private_information = {
//   //   balence: 35000,
//   //   pin: 1234
//   // }

//   // ? conbine 2 object
//   // let full_information = { ...public_information, ...private_information }

//   // console.log(full_information)

//   // let update_p_i = { ...private_information, salary: 15000 }
//   // console.log(update_p_i)


//   // todo  rest operator
//   // function get_data(a, b, c, ...value) {
//   //   console.log(a)
//   //   console.log(b)
//   //   console.log(c)
//   //   console.log("Remaining value ", value)
//   // }


//   // const total = (a, b, ...num) => {
//   //   console.log(num)
//   //   let sum = 0;
//   //   for (let a of num) {
//   //     sum = sum + a
//   //   }
//   //   console.log('Total :- ', sum)
//   // }


//   // let data = ['Apple', 'Mango', 'Charry', 'Pinaple']
//   // let [a, ...remaining] = data;
//   // console.log(a)
//   // console.log(remaining)


//   const [info, setinfo] = useState({
//     name: "akash",
//     age: 22,
//     email: "akash@gmail.com"
//   })

//   const update = () => {
//     setinfo({
//       ...info,
//       age: 25,
//     })
//   }

//   return (
//     <div>
//       {/* <h1>hello</h1> */}
//       {/* <button onClick={() => { get_data("a", 'b', 'c', 'd', 'e') }}>Click</button> */}

//       {/* <button onClick={() => { total(10, 20, 30, 40) }} >get total</button> */}
//       <h1>{info.name}</h1>
//       <h1>{info.age}</h1>
//       <h1>{info.email}</h1>

//       <button onClick={() => { update() }}>update age</button>

//     </div>
//   )
// }

// export default App;




import React, { useEffect } from "react";
import { useState } from "react";
import A from "./A";
function App() {
  // Task: Create a function that accepts a student's name and any number of marks.
  //   Requirements:
  //   1. First argument should be the student's name.
  //   2. Remaining arguments should be stored using Rest Operator.
  //   3. Calculate total marks.
  //   4. Calculate average marks.
  //   5. Display the result.

  const [name, setName] = useState()
  const [t_m, setT_m] = useState()
  const [A_M, setA_M] = useState()
  const [dispa, setDisa] = useState()
  function student_data(n, ...marks) {

    setName(n)
    setDisa(true)
    let total_marks = 0;
    let count = 0
    for (let m of marks) {
      total_marks = total_marks + m
      count = count + 1
    }
    setT_m(total_marks)
    setA_M(total_marks / count)
  }

  useEffect(() => {
    console.log('a is call ')
  }, [dispa])


  return (
    <div>
      <h1>{name}</h1>
      <p className="">Total Marks :- {t_m}</p>
      <p>Avg Marks :- {A_M}</p>
      <button onClick={() => { student_data("rajat", 10, 20, 30) }}>Result</button>

      {
        dispa ? <A /> : null
      }
    </div>
  )
}

export default App;
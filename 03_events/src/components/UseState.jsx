import React, { useState } from "react";

function UseState() {


    // const [marks, setMarks] = useState([10, 20, 30])

    // const handleMarks = () => {
    //     setMarks([80, 78, 98, 45, 68])
    //     console.log("Updated Marks", marks)
    // }

    const [info, setInfo] = useState({
        name: "Akash",
        email: "akash@gmail.com",
        number: 789456123,
    })

    const handleStd = () => {
        setInfo({ ...info, std: 12, number:1010101010 })
    }

    return (
        <div>
            <h1>Use State Hook</h1>
            {/* <button onClick={handleMarks}>Add</button>
            <h1>{marks}</h1> */}

            <button onClick={() => { handleStd() }}>add std</button>
            <h1>Name :- {info.name}</h1>
            <h1>email :- {info.email}</h1>
            <h1>number :- {info.number}</h1>
            <h1>Std :- {info.std}</h1>

        </div>
    )

}

export default UseState
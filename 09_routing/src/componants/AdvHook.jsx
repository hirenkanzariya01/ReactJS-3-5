import React, { useCallback, useEffect, useMemo } from "react";
import { useState } from "react";


function AdvHook() {

    const [count, setCount] = useState(0)
    const [number, setNumber] = useState(0)

    // const fun = useCallback(() => {
    //     console.log(number)
    // }, [number])

    // fun()


    // const square = useMemo(() => {
    //     return number * number
    // }, [number])



    return (
        <div className="container">

            <h1>useCallback and Usememo Hook</h1>

            <h1>{count}</h1>
            <h1>{number}</h1>
            <h2>Square :- {square}</h2>

            <button onClick={() => { setCount(count + 1) }}>Count</button>
            <button onClick={() => { setNumber(number + 1) }}>Number</button>

        </div>
    )
}

export default AdvHook
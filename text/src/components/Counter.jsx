import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "../features/counter/counterSlice";

function Counter() {

    const count = useSelector((state)=> state.counter.count)
    const dispatch = useDispatch()


    return (
        <>
            <h1>Redux Counter Application</h1>
            <h2>Count: {count}</h2>

            <button onClick={() => dispatch(increment())}>
                Increment
            </button>

            <button onClick={() => dispatch(decrement())}>
                Decrement
            </button>

            <button onClick={() => dispatch(reset())}>
                Reset
            </button>
        </>
    )

}

export default Counter
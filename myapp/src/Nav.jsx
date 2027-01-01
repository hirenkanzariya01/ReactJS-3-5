import React from "react";
import Form from './components/Form.jsx'
import store from "./app/store.js";

import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./features/counter/counterSlice.js";


function Nav() {
    const count = useSelector(state => state.counter.count)
    const dispatch = useDispatch()
    return (
        <>

            <h1>{count}</h1>
            <button onClick={() => { dispatch(increment()) }}>+</button>
            <button onClick={() => { dispatch(decrement()) }}>-</button>
        </>
    )
}
export default Nav
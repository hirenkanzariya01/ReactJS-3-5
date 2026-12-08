import React, { useEffect, useState } from "react";

function Form() {

    const [email, setEmail] = useState()
    const [password, setPassword] = useState()

    const [local_email, setLocal_Email] = useState()
    const [local_pass, setLocal_pass] = useState()

    const getData = (event) => {
        event.preventDefault();
        console.log("Email :- ", email)
        console.log("password :- ", password)
        localStorage.setItem("email", email)
        localStorage.setItem('pass', password)
    }


    const clear_data = () => {
        localStorage.clear()
    }

    useEffect(() => {
        const localStorage_email = localStorage.getItem('email')
        const localStorage_pass = localStorage.getItem('pass')
        setLocal_Email(localStorage_email)
        setLocal_pass(localStorage_pass)
    }, [])

    return (
        <>
            <h1>Login Form</h1>
            <form action="" onSubmit={getData}>
                <label htmlFor="email">Email :- </label>
                <input type="text" placeholder="Enter Email " id="email" onChange={(e) => { setEmail(e.target.value) }} />

                <br />
                <br />

                <label htmlFor="pass">Password :- </label>
                <input type="text" placeholder=" Enter Password" id="pass" onChange={(e) => { setPassword(e.target.value) }} />
                <br />
                <br />

                <button type="submit"> Login</button>

                <h2>{local_email}</h2>
                <h2>{local_pass}</h2>

                <button onClick={() => { clear_data() }}>Clear Data</button>
            </form>
        </>
    )
}

export default Form
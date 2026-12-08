import React from "react";
import { useState } from "react";
function Form() {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const [show, setShow] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setShow(true)
    }

    const handleUsername = (e) => {
        setUsername(e.target.value)
    }
    const handlePassword = (e) => {
        setPassword(e.target.value)
    }
    return (
        <div>

            <form onSubmit={(e) => { handleSubmit(e) }} >
                <label htmlFor="">Username</label>
                <input type="text" placeholder="Enter Username" onChange={(e) => { handleUsername(e) }} />
                <br />
                <br />
                <label htmlFor="">Password</label>
                <input type="password" placeholder="Enter Password" onChange={(e) => { handlePassword(e) }} />

                <br />
                <br />

                <button type="submit">submit</button>
            </form>


            {
                show ?
                    <div>
                        <h1>{username}</h1>
                        <h1>{password}</h1>
                    </div>
                    :
                    null
            }

            {/* {
                show && <div>
                    <h1>{username}</h1>
                    <h1>{password}</h1>
                </div>
            } */}

        </div>
    )

}

export default Form;
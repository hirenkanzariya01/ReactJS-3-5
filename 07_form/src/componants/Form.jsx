import React, { useRef, useState, useEffect } from "react";

function Form() {

    const [users, setUsers] = useState([])

    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        number: ""
    })

    const handleChange = (e) => {
        setData({
            ...data, [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const updated_data = [...users, data]
        setUsers(updated_data)
        console.log(users)
        setData({
            name: "",
            password: "",
            email: "",
            number: ""
        })
        localStorage.setItem("UserData", JSON.stringify(updated_data))
    }

    useEffect(() => {
        const dataFrom_local = localStorage.getItem('UserData')
        setUsers(JSON.parse(dataFrom_local))
    }, [])

    return (
        <>
            <h1>Form</h1>

            <form action="" onSubmit={handleSubmit}>
                <label htmlFor="" >Name </label>
                <input type="text" name="name" placeholder="Enter Name " onChange={(e) => { handleChange(e) }} value={data.name} />
                <br />
                <label htmlFor="">Email </label>
                <input type="text" name="email" placeholder="Enter Email " onChange={(e) => { handleChange(e) }} value={data.email} />
                <br />
                <label htmlFor="">Password </label>
                <input type="password" name="password" placeholder="Enter Password " onChange={(e) => { handleChange(e) }} value={data.password} />
                <br />
                <label htmlFor="">Mobile Number </label>
                <input type="text" name="number" placeholder="Enter Mobile Number " onChange={(e) => { handleChange(e) }} value={data.number} />
                <br />
                <button type="submit">Submit</button>
            </form>

            <h1>Users List</h1>
            {
                users.map((user) => {
                    return (
                        <div>
                            <p style={{ fontSize: "22px", color: "red" }}>{user.name}</p>
                            <p>{user.email}</p>
                            <p>{user.number}</p>
                        </div>
                    )
                })
            }
        </>
    )
}

export default Form;
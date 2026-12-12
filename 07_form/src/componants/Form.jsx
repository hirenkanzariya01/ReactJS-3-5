import React, { useRef, useState, useEffect } from "react";

function Form() {

    const [users, setUsers] = useState([])

    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        number: ""
    })

    const [updateIndex, setUpdateIndex] = useState()

    const handleChange = (e) => {
        setData({
            ...data, [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        let updated_data;
        if (updateIndex != null) {
            let n_d =[...users[updateIndex], users[updateIndex]]
            console.log("---",n_d)
            // updated_data = [...users,
            setUsers(updated_data)
            console.log(updated_data)
        }
        else {
            updated_data = [...users, data]
            setUsers(updated_data)
            console.log(updated_data)
        }

        setData({
            name: "",
            password: "",
            email: "",
            number: ""
        })
        localStorage.setItem("UserData", JSON.stringify(updated_data))
    }

    const handleDelete = (index) => {
        let new_data = users.filter((data, i) => {
            return (
                i != index
            )
        })
        setUsers(new_data)
        localStorage.setItem("UserData", JSON.stringify(new_data))
    }

    const handleUpdate = (i) => {
        console.log(users[i])
        setData(users[i])
        setUpdateIndex(i)
    }

    useEffect(() => {
        // const dataFrom_local = localStorage.getItem('UserData')
        // setUsers(JSON.parse(dataFrom_local))
    }, [])

    return (
        <div className="maindiv">
            <h1 className="heading">Form</h1>
            <div className="Form_container">
                <form action="" onSubmit={handleSubmit} className="form">
                    <label htmlFor="" >Name </label>   <br />
                    <input type="text" name="name" placeholder="Enter Name " onChange={(e) => { handleChange(e) }} value={data.name} />
                    <br />
                    <label htmlFor="">Email </label>   <br />
                    <input type="text" name="email" placeholder="Enter Email " onChange={(e) => { handleChange(e) }} value={data.email} />
                    <br />
                    <label htmlFor="">Password </label>   <br />
                    <input type="password" name="password" placeholder="Enter Password " onChange={(e) => { handleChange(e) }} value={data.password} />
                    <br />
                    <label htmlFor="">Mobile Number </label>   <br />
                    <input type="text" name="number" placeholder="Enter Mobile Number " onChange={(e) => { handleChange(e) }} value={data.number} />
                    <br />
                    <div className="btn">

                        <button type="submit">Submit</button>

                    </div>
                </form>
            </div>
            <h1>Users List</h1>
            <div className="card_container">

                {
                    users?.map((user, index) => {
                        return (
                            <div className="card">
                                <p className="data">{user.name}</p>
                                <p className="data">{user.email}</p>
                                <p className="data"> {user.number}</p>
                                <button onClick={() => { handleUpdate(index) }}>Update</button>
                                <button onClick={() => { handleDelete(index) }}>Delete</button>
                            </div>
                        )
                    })
                }
            </div>

        </div>
    )
}

export default Form;
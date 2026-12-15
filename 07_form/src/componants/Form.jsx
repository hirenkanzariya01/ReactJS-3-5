import React, { useRef, useState, useEffect } from "react";

function Form() {

    const [users, setUsers] = useState([])

    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        number: "",
        gender: '',
        city: '',
        hobbies: []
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
            updated_data = [...users]
            updated_data[updateIndex] = data
            setUsers(updated_data)
            setUpdateIndex(null)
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
            number: "",
            gender: '',
            city: ''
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
        setData(users[i])
        setUpdateIndex(i)
    }
    const handleCheckbox = (e) => {

        if (e.target.checked) {
            setData({
                ...data,
                hobbies: [...data.hobbies, e.target.value]
            })
        }
        else {
            console.log(e.target.value)
            setData({
                ...data,
                hobbies: data.hobbies.filter((a) => a != e.target.value)
            })
        }
    }

    useEffect(() => {
        const dataFrom_local = localStorage.getItem('UserData')
        setUsers(JSON.parse(dataFrom_local))
    }, [])

    return (
        <div className="maindiv">
            <h1 className="heading">Form</h1>
            <div className="Form_container">
                <form action="" onSubmit={handleSubmit} className="form">
                    <label htmlFor="" >Name </label>   <br />
                    <input className="input_box" type="text" name="name" placeholder="Enter Name " onChange={(e) => { handleChange(e) }} value={data.name} />
                    <br />
                    <label htmlFor="">Email </label>   <br />
                    <input className="input_box" type="text" name="email" placeholder="Enter Email " onChange={(e) => { handleChange(e) }} value={data.email} />
                    <br />
                    <label htmlFor="">Password </label>   <br />
                    <input className="input_box" type="password" name="password" placeholder="Enter Password " onChange={(e) => { handleChange(e) }} value={data.password} />
                    <br />
                    <label htmlFor="">Mobile Number </label>   <br />
                    <input className="input_box" type="text" name="number" placeholder="Enter Mobile Number " onChange={(e) => { handleChange(e) }} value={data.number} />
                    <br />
                    <label htmlFor="">Gender</label>

                    <br />
                    <input type="radio" name="gender" id="male" value="Male" onChange={(e) => { handleChange(e) }} checked={data.gender == "Male"} /><label htmlFor="male"> Male</label>
                    <br />
                    <input type="radio" name="gender" id="female" value="Female" onChange={(e) => { handleChange(e) }} checked={data.gender == 'Female'} /><label htmlFor="female" > Female</label>
                    <br />

                    <div style={{ marginTop: '10px' }}>
                        <label htmlFor="" className="citylabel" >Select City </label>
                        <select className="select" name="city" onChange={(e) => { handleChange(e) }} value={data.city}>
                            <option value="" disabled selected>Choose City</option>
                            <option value="Rajkot">Rajkot</option>
                            <option value="Surat">Surat</option>
                            <option value="Ahamdabad">Ahamdabad</option>
                            <option value="Surendranagar">Surendranagar</option>
                            <option value="Bhavnagar">Bhavnagar</option>
                        </select>
                    </div>

                    <div className="hobbies">
                        <label htmlFor="">Hobbies</label><br />

                        <input type="checkbox" value="drawing" name="hobbies" onChange={handleCheckbox} /> Drawing
                        <input type="checkbox" value="movie" name="hobbies" onChange={handleCheckbox} /> Movie
                        <input type="checkbox" value="gamming" name="hobbies" onChange={handleCheckbox} /> Gamming
                        <input type="checkbox" value="coding" name="hobbies" onChange={handleCheckbox} /> Coding
                    </div>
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
                            <div className="card" key={index}>
                                <p className="data">Name :- {user.name}</p>
                                <p className="data">Email :- {user.email}</p>
                                <p className="data">Number :- {user.number}</p>
                                <p className="data">Gender :- {user.gender}</p>
                                <p className="data">City :- {user.city}</p>
                                <p className="data">Hobbies :- {user.hobbies?.join(" | ")}</p>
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
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


function Form() {

    let hobbits_list = ["Cricket", "Chess", "Movie", "Sleeping", "coding"]
    let city_list = ["Rajkot", "Bhavnagar", "surat", 'Bhuj']

    let navigate = useNavigate()
    let { id } = useParams()


    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        number: "",
        gender: "",
        city: "",
        hobbies: []
    })

    const [error, setError] = useState()
    const [users, setUsers] = useState([])


    const validate = () => {
        let err = {}

        if (data.name == "") {
            err.name = "Name is Required."
        }
        if (data.email == "") {
            err.email = "Email is Required."
        }

        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
            err.email = "Please Provide Valid Email."
        }
        if (data.password == "") {
            err.password = "Password is required"
        }
        else if (data.password.length < 6) {
            err.password = "please Provide Min 6 Char Password"
        }
        if (data.number == "") {
            err.number = "Number is required"
        }
        if (data.gender == "") {
            err.gender = "gender is required"
        }
        if (data.city == "") {
            err.city = "city is required"
        }
        if (data.hobbies.length == 0) {
            err.hobbies = "Hobbies is required"
        }

        setError(err)
        return Object.keys(err).length == 0
    }


    const handleChange = (e) => {
        let val_name = e.target.name
        let value = e.target.value
        setData({
            ...data,
            [val_name]: value
        })
    }

    const handleCheckbox = (e) => {
        let checked = e.target.checked
        let value = e.target.value

        setData({
            ...data,
            hobbies: checked ? [...data.hobbies, value] : data.hobbies.filter((e) => { return e != value })
        })

    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (validate()) {

            let new_data = { ...data, ID: Date.now() }

            if (id != null) {
                // update
                let existingUsers = JSON.parse(localStorage.getItem('users')) || [];
                let a = existingUsers.map((e) => {
                    if (e.ID == id) {
                        return data
                    }
                    return e
                })
                localStorage.setItem('users', JSON.stringify(a))
            }

            else {
                // add 
                let existingUsers = JSON.parse(localStorage.getItem('users')) || [];
                existingUsers.push(new_data);
                localStorage.setItem('users', JSON.stringify(existingUsers));
            }

            console.log("Form Submit Successfully!");



            setData({
                name: "",
                email: "",
                password: "",
                number: "",
                gender: "",
                city: "",
                hobbies: []
            })
            navigate('/userlist')
        }
        else {
            console.log('Please Fill All Fields ')
        }
    }



    useEffect(() => {
        console.log('ID', id)
        if (id) {
            let all_records = JSON.parse(localStorage.getItem('users'))
            setUsers(all_records)
            let update_record = all_records.filter((e) => e.ID == id)
            setData(update_record[0])
        }
    }, [id])


    return (
        <>

            <div className="container mt-3 d-flex justify-content-center">
                <div className="card  col-6 shadow">
                    <div className="header text-center bg-primary text-light p-2">
                        <h4>Registration Form</h4>
                    </div>
                    <div className="p-4">
                        <form onSubmit={handleSubmit}>
                            <div className="name pt-3">
                                <label htmlFor="" className="form-label">Name</label>
                                <input type="text" name="name" id="" className="form-control" placeholder="Enter Name" onChange={(e) => handleChange(e)} value={data?.name} />
                                <small className="text-danger ps-2">{error?.name} </small>
                            </div>

                            <div className="email pt-3  ">
                                <label htmlFor="" className="form-label">Email </label>
                                <input type="text" name="email" id="" className="form-control" placeholder="Enter Email" onChange={(e) => handleChange(e)} value={data?.email} />
                                <small className="text-danger ps-2">{error?.email} </small>
                            </div>

                            <div className="Password pt-3">
                                <label htmlFor="" className="form-label">Password</label>
                                <input type="password" name="password" id="" className="form-control" placeholder="Enter Password" onChange={(e) => handleChange(e)} value={data?.password} />
                                <small className="text-danger ps-2">{error?.password} </small>
                            </div>

                            <div className="Number pt-3">
                                <label htmlFor="" className="form-label">Number </label>
                                <input type="text" name="number" id="" className="form-control" placeholder="Enter Number" onChange={(e) => handleChange(e)} value={data?.number} />
                                <small className="text-danger ps-2">{error?.number} </small>
                            </div>
                            <div className="Gender pt-3">
                                <label className="form-label">Gender </label><br></br >
                                <div className="ps-4">
                                    <input type="radio" name="gender" id="male" className="me-2 form-check-input" onChange={(e) => handleChange(e)} value="male" checked={data?.gender == "male"} />
                                    <label htmlFor="male" className="form-label">Male </label>
                                    <br></br>
                                    <input type="radio" name="gender" id="female" className="me-2 form-check-input" onChange={(e) => handleChange(e)} value="female" checked={data?.gender == "female"} />
                                    <label htmlFor="female" className="form-label" >Female </label>
                                    <small className="text-danger ps-2">{error?.gender} </small>

                                </div>
                            </div>

                            <div>
                                <label className="form-label">Hobbies </label><br></br >
                                {
                                    hobbits_list.map((h) => {
                                        return (
                                            <div className="ps-4" key={h} >
                                                <input type="checkbox" className="form-check-input me-2" value={h} onChange={(e) => handleCheckbox(e)} checked={data?.hobbies?.includes(h)} />
                                                <label>{h}</label><br></br>
                                            </div>
                                        )
                                    })
                                }
                                <small className="text-danger ps-2">{error?.hobbies} </small>

                            </div>

                            <div className="mt-3">
                                <select name="city" id="" className="form-select" onChange={(e) => handleChange(e)} value={data?.city}>
                                    {
                                        city_list.map((c) => {
                                            return (
                                                <option key={c}>{c}</option>
                                            )
                                        })
                                    }
                                </select>
                                <small className="text-danger ps-2">{error?.city} </small>

                            </div>
                            <div className="mt-3">
                                <button type="submit" className="btn btn-primary w-100 ">{id ? 'Update' : 'Submit'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Form
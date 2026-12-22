import React, { useState } from "react";

function Form() {

    let hobbits_list = ["Cricket", "Chess", "Movie", "Sleeping", "coding"]
    let city_list = ["Rajkot", "Bhavnagar", "surat", 'Bhuj']

    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        number: "",
        gender: "",
        city: "",
        hobbies: []
    })


    const handleChange = (e) => {
        let val_name = e.target.name
        let value = e.target.value
        setData({
            ...data,
            [val_name]: value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('Form Submit successfully')
        console.log(data)
    }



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
                                <input type="text" name="name" id="" className="form-control" placeholder="Enter Name" onChange={(e) => handleChange(e)} />
                            </div>

                            <div className="email pt-3  ">
                                <label htmlFor="" className="form-label">Email </label>
                                <input type="text" name="email" id="" className="form-control" placeholder="Enter Email" onChange={(e) => handleChange(e)} />
                            </div>

                            <div className="Password pt-3">
                                <label htmlFor="" className="form-label">Password</label>
                                <input type="password" name="password" id="" className="form-control" placeholder="Enter Password" onChange={(e) => handleChange(e)} />
                            </div>

                            <div className="Number pt-3">
                                <label htmlFor="" className="form-label">Number </label>
                                <input type="text" name="number" id="" className="form-control" placeholder="Enter Number" onChange={(e) => handleChange(e)} />
                            </div>
                            <div className="Gender pt-3">
                                <label className="form-label">Gender </label><br></br >
                                <div className="ps-4">
                                    <input type="radio" name="gender" id="male" className="me-2 form-check-input" onChange={(e) => handleChange(e)} />
                                    <label htmlFor="male" className="form-label">Male </label>
                                    <br></br>
                                    <input type="radio" name="gender" id="female" className="me-2 form-check-input" onChange={(e) => handleChange(e)} />
                                    <label htmlFor="female" className="form-label" >Female </label>
                                </div>
                            </div>

                            <div>
                                <label className="form-label">Hobbies </label><br></br >
                                {
                                    hobbits_list.map((h) => {
                                        return (
                                            <div className="ps-4" key={h} >

                                                <input type="checkbox" className="form-check-input me-2" />
                                                <label>{h}</label><br></br>

                                            </div>
                                        )
                                    })
                                }

                            </div>

                            <div className="mt-3">
                                <select name="city" id="" className="form-select" onChange={(e) => handleChange(e)}>
                                    {
                                        city_list.map((c) => {
                                            return (
                                                <option key={c}>{c}</option>
                                            )
                                        })
                                    }
                                </select>
                            </div>
                            <div className="mt-3">
                                <button type="submit" className="btn btn-primary w-100 ">Submit</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Form
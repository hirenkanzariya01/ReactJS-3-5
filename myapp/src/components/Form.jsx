
import React, { useState } from "react";

function Form() {

    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        gender: "",
        hobbies: [],
        city: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        setData({
            ...data,
            [name]: value
        });
    };

    const handleCheckbox = (e) => {
        const { value, checked } = e.target;

        setData({
            ...data,
            hobbies: checked
                ? [...data.hobbies, value]
                : data.hobbies.filter((item) => item !== value)
        });
    };

    const validate = () => {
        let err = {};

        if (!data.name.trim()) {
            err.name = "Name is required";
        }

        if (!data.email.trim()) {
            err.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            err.email = "Enter valid email";
        }

        if (!data.password) {
            err.password = "Password is required";
        } else if (data.password.length < 6) {
            err.password = "Password must be at least 6 characters";
        }

        if (!/^[0-9]{10}$/.test(data.phone)) {
            err.phone = "Enter valid 10 digit phone number";
        }

        if (!data.gender) {
            err.gender = "Please select gender";
        }

        if (data.hobbies.length === 0) {
            err.hobbies = "Select at least one hobby";
        }

        if (!data.city) {
            err.city = "Please select city";
        }

        setErrors(err);

        return Object.keys(err).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validate()) {
            alert("Form Submitted Successfully!");

            console.log(data);

            setData({
                name: "",
                email: "",
                password: "",
                phone: "",
                gender: "",
                hobbies: [],
                city: ""
            });

            setErrors({});
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">

                    <div className="card shadow">
                        <div className="card-header bg-primary text-white text-center">
                            <h3>Registration Form</h3>
                        </div>

                        <div className="card-body">

                            <form onSubmit={handleSubmit}>

                                {/* Name */}
                                <div className="mb-3">
                                    <label className="form-label">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        placeholder="Enter name"
                                        value={data.name}
                                        onChange={handleChange}
                                    />
                                    <small className="text-danger">{errors.name}</small>
                                </div>

                                {/* Email */}
                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="text"
                                        name="email"
                                        className="form-control"
                                        placeholder="Enter email"
                                        value={data.email}
                                        onChange={handleChange}
                                    />
                                    <small className="text-danger">{errors.email}</small>
                                </div>

                                {/* Password */}
                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control"
                                        placeholder="Enter password"
                                        value={data.password}
                                        onChange={handleChange}
                                    />
                                    <small className="text-danger">{errors.password}</small>
                                </div>

                                {/* Phone */}
                                <div className="mb-3">
                                    <label className="form-label">Phone</label>
                                    <input
                                        type="text"
                                        name="phone"
                                        className="form-control"
                                        placeholder="Enter phone number"
                                        value={data.phone}
                                        onChange={handleChange}
                                    />
                                    <small className="text-danger">{errors.phone}</small>
                                </div>

                                {/* Gender */}
                                <div className="mb-3">
                                    <label className="form-label">Gender</label>
                                    <div>
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="Male"
                                            checked={data.gender === "Male"}
                                            onChange={handleChange}
                                        /> Male

                                        <input
                                            type="radio"
                                            name="gender"
                                            value="Female"
                                            className="ms-3"
                                            checked={data.gender === "Female"}
                                            onChange={handleChange}
                                        /> Female
                                    </div>
                                    <small className="text-danger">{errors.gender}</small>
                                </div>

                                {/* Checkbox */}
                                <div className="mb-3">
                                    <label className="form-label">Hobbies</label>
                                    <div>
                                        {["Reading", "Playing", "Coding"].map((hobby) => (
                                            <div className="form-check" key={hobby}>
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                    value={hobby}
                                                    checked={data.hobbies.includes(hobby)}
                                                    onChange={handleCheckbox}
                                                />
                                                <label className="form-check-label">
                                                    {hobby}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                    <small className="text-danger">{errors.hobbies}</small>
                                </div>

                                {/* Selection */}
                                <div className="mb-3">
                                    <label className="form-label">City</label>
                                    <select
                                        name="city"
                                        className="form-select"
                                        value={data.city}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select City</option>
                                        <option value="Rajkot">Rajkot</option>
                                        <option value="Ahmedabad">Ahmedabad</option>
                                        <option value="Surat">Surat</option>
                                        <option value="Vadodara">Vadodara</option>
                                    </select>
                                    <small className="text-danger">{errors.city}</small>
                                </div>

                                {/* Submit */}
                                <button type="submit" className="btn btn-primary w-100">
                                    Submit
                                </button>

                            </form>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Form;

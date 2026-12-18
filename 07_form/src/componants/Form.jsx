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
    const [nameErr, setNameErr] = useState(false)
    const [emailErr, setEmailErr] = useState(false)
    const [genderErr, setGenderErr] = useState(false)
    const [numberErr, setNumberErr] = useState(false)
    const [passErr, setPassErr] = useState(false)
    const [cityErr, setCityErr] = useState(false)
    const [hobbiesErr, setHobbiesErr] = useState(false)

    const [search, setSearch] = useState('')
    const [sortValue, setSortValue] = useState('')



    const handleChange = (e) => {
        setData({
            ...data, [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (data.name == "") {
            setNameErr(true)
            return
        }
        else {
            setNameErr(false)
        }
        if (data.email == "") {
            setEmailErr(true)
            return
        }
        else {
            setEmailErr(false)
        }
        if (data.gender == "") {
            setGenderErr(true)
            return
        }
        else {
            setGenderErr(false)
        }
        if (data.number == "") {
            setNumberErr(true)
            return
        }
        else {
            setNumberErr(false)
        }
        if (data.password == "") {
            setPassErr(true)
            return
        }
        else {
            setPassErr(false)
        }
        if (data.city == "") {
            setCityErr(true)
            return
        }
        else {
            setCityErr(false)
        }
        if (data?.hobbies == []) {
            setHobbiesErr(true)
            return
        }
        else {
            setHobbiesErr(false)
        }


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
            city: '',
            hobbies: []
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
                hobbies: [...data?.hobbies, e.target.value]
            })
        }
        else {
            console.log(e.target.value)
            setData({
                ...data,
                hobbies: data?.hobbies.filter((a) => a != e.target.value)
            })
        }
    }

    let filterData = users.map((u, index) => { return { ...u, customIndex: index } }).filter((user) => { return user.name.toLowerCase().includes(search.toLowerCase()) || user.email.toLowerCase().includes(search.toLowerCase()) })
    filterData.sort((a, b) => {
        if (sortValue == "asc") {
            return a?.name?.localeCompare(b?.name)
        }
        else if (sortValue == 'desc') {
            return b?.name?.localeCompare(a?.name)
        }
    })


    console.log("Filter Data --- ", filterData)
    const total_record = filterData.length
    const [record_parPage, setRecordParPage] = useState(6)
    const total_page = Math.ceil(total_record / record_parPage)
    const [currentPage, setCurrentPage] = useState(1)
    let ending_index = currentPage * record_parPage
    let starting_index = ending_index - record_parPage

    let result = filterData.slice(starting_index, ending_index)

    let btn = []
    for (let i = 0; i < total_page; i++) {
        btn.push(i + 1)
    }
    console.log(btn)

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
                    {nameErr ? <p className="err">Name is Required</p> : null}
                    <br />
                    <label htmlFor="">Email </label>   <br />
                    <input className="input_box" type="text" name="email" placeholder="Enter Email " onChange={(e) => { handleChange(e) }} value={data.email} />
                    {emailErr ? <p className="err">Email is Required</p> : null}
                    <br />
                    <label htmlFor="">Password </label>   <br />
                    <input className="input_box" type="password" name="password" placeholder="Enter Password " onChange={(e) => { handleChange(e) }} value={data.password} />
                    {passErr ? <p className="err">Password is Required</p> : null}
                    <br />
                    <label htmlFor="">Mobile Number </label>   <br />
                    <input className="input_box" type="text" name="number" placeholder="Enter Mobile Number " onChange={(e) => { handleChange(e) }} value={data.number} />
                    {numberErr ? <p className="err">Mobile number is Required</p> : null}
                    <br />
                    <label htmlFor="">Gender</label>

                    <br />
                    <input type="radio" name="gender" id="male" value="Male" onChange={(e) => { handleChange(e) }} checked={data.gender == "Male"} /><label htmlFor="male"> Male</label>
                    <br />
                    <input type="radio" name="gender" id="female" value="Female" onChange={(e) => { handleChange(e) }} checked={data.gender == 'Female'} /><label htmlFor="female" > Female</label>
                    {genderErr ? <p className="err">Gender is Required</p> : null}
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
                        {cityErr ? <p className="err">City is Required</p> : null}
                    </div>

                    <div className="hobbies">
                        <label htmlFor="">Hobbies</label><br />
                        <input type="checkbox" value="drawing" name="hobbies" onChange={handleCheckbox} checked={data.hobbies.includes('drawing')} /> Drawing
                        <input type="checkbox" value="movie" name="hobbies" onChange={handleCheckbox} checked={data.hobbies.includes('movie')} /> Movie
                        <input type="checkbox" value="gamming" name="hobbies" onChange={handleCheckbox} checked={data.hobbies.includes('gamming')} /> Gamming
                        <input type="checkbox" value="coding" name="hobbies" onChange={handleCheckbox} checked={data.hobbies.includes('coding')} /> Coding
                        {hobbiesErr ? <p className="err">Hobbies is Required</p> : null}
                    </div>
                    <div className="btn">
                        <button type="submit">Submit</button>
                    </div>
                </form>
            </div>

            <div>
                <input type="text" placeholder="Search Here." className="searchBox" onChange={(e) => { setSearch(e.target.value) }} />
                <select onChange={(e) => { setSortValue(e.target.value) }}>
                    <option value="">Default</option>
                    <option value="asc">A-Z</option>
                    <option value="desc">Z-A</option>
                </select>
            </div>

            <div style={{ marginLeft: '50px' }}>
                <h1>Users List</h1>
                <div className="card_container">

                    {
                        result?.map((user, index) => {
                            return (
                                <div className="card" key={index}>
                                    <p className="data">Name :- {user.name}</p>
                                    <p className="data">Email :- {user.email}</p>
                                    <p className="data">Number :- {user.number}</p>
                                    <p className="data">Gender :- {user.gender}</p>
                                    <p className="data">City :- {user.city}</p>
                                    <p className="data">Hobbies :- {user.hobbies?.join(" | ")}</p>
                                    <button onClick={() => { handleUpdate(user.customIndex) }}>Update</button>
                                    <button onClick={() => { handleDelete(user.customIndex) }}>Delete</button>
                                </div>
                            )
                        })
                    }
                </div>

                <div className="pagination">
                    <button onClick={() => { setCurrentPage(currentPage - 1) }} disabled={currentPage == 1}>Previous</button>

                    {btn.map((e) => {
                        return (
                            <button onClick={() => { setCurrentPage(e) }} className={currentPage == e ? "ac" : "dis"} >{e}</button>
                        )
                    })}

                    <button onClick={() => { setCurrentPage(currentPage + 1) }} disabled={currentPage == total_page}>Next</button>
                </div>

            </div>
        </div>
    )
}

export default Form;
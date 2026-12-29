import React, { use, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoPlayBack } from "react-icons/io5";

function UserList() {
    const navigate = useNavigate()
    const [users, setUsers] = useState([])
    const [search, setSearch] = useState('')
    const [sort, setSort] = useState('')

    let record_par_page = 3
    const [currentPage, setCurrentPage] = useState(1)
    let total_record = users.length

    let end_index = currentPage * record_par_page
    let start_index = end_index - record_par_page


    const handleSearch = () => {
        let searchData = users.filter((e) => {
            return e.name.toLowerCase().includes(search.toLowerCase()) || e.email.toLowerCase().includes(search.toLowerCase())
        })
        console.log(searchData)
        setUsers(searchData)
        setSearch('')
    }
    const handleReset = () => {
        let data = JSON.parse(localStorage.getItem('users')) || []
        setUsers(data)

    }



    const handleSort = (e) => {
        setSort(e.target.value)
        let sort_Data = users.sort((a, b) => {
            if (e.target.value == 'asc') {
                return a.name.localeCompare(b.name)
            }
            else if (e.target.value == 'desc') {
                return b.name.localeCompare(a.name)
            }
        })
    }

    useEffect(() => {
        setUsers(users.slice(start_index, end_index))
        console.log('---')
    }, [currentPage])

    useEffect(() => {
        let data = JSON.parse(localStorage.getItem('users')) || []
        setUsers(data)
    }, [])

    return (
        <div className="container">
            <button onClick={() => { navigate('/') }} className="btn btn-primary my-5" > <IoPlayBack /> Back</button>

            <div className="search-box mb-3 d-flex gap-3" >
                <input type="search" placeholder="Search Name and Email ..." className="form-control" name="" id="" style={{ width: '250px' }} onChange={(e) => { setSearch(e.target.value) }} value={search} />
                <button className="btn btn-primary" onClick={handleSearch}>Search</button>
                <button className="btn btn-warning" onClick={handleReset}>Reset</button>
            </div>
            <div className="mb-3">
                <select name="" id="" className="form-select" style={{ width: '250px' }} onChange={handleSort}>
                    <option value="">Default</option>
                    <option value="asc">A to Z</option>
                    <option value="desc">Z to A</option>
                </select>
            </div>
            <table className="table table-bordered" border='2'>

                <thead>
                    <tr>
                        <th>No</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Number</th>
                        <th>gender</th>
                        <th>City</th>
                        <th>Hobbies</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>

                    {
                        users.map((u, index) => {
                            return (
                                <tr key={index}>
                                    <td>{index}</td>
                                    <td>{u.name}</td>
                                    <td>{u.email}</td>
                                    <td>{u.number}</td>
                                    <td>{u.gender}</td>
                                    <td>{u.city}</td>
                                    <td>{u.hobbies}</td>
                                    <td>
                                        <button className="btn btn-success  m-2" onClick={() => { navigate(`/update/${u?.ID}`) }}>Update</button>
                                        <button className="btn btn-danger m-2" onClick={() => { navigate(`/delete/${u?.ID}`) }}>Delete</button>
                                    </td>
                                </tr>
                            )
                        })
                    }
                </tbody>


            </table>

            <nav aria-label="Page navigation example">
                <ul class="pagination">
                    <li class="page-item"><a class="page-link" href="#" onClick={() => setCurrentPage(currentPage - 1)}>Previous</a></li>
                    <li class="page-item"><a class="page-link" href="#">1</a></li>
                    <li class="page-item"><a class="page-link" href="#">2</a></li>
                    <li class="page-item"><a class="page-link" href="#">3</a></li>
                    <li class="page-item"><a class="page-link" href="#" onClick={() => setCurrentPage(currentPage + 1)}>Next</a></li>
                </ul>
            </nav>

        </div>
    )
}

export default UserList
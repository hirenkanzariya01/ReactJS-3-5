import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoPlayBack } from "react-icons/io5";

function UserList() {
    const navigate = useNavigate()
    const [users, setUsers] = useState([])

    useEffect(() => {
        let data = JSON.parse(localStorage.getItem('users')) || []
        console.log('Data', data)
        setUsers(data)
    }, [])

    return (
        <div className="container">
            <button onClick={() => { navigate('/') }} className="btn btn-primary my-5" > <IoPlayBack /> Back</button>

            <table className="table table-bordered" border='2'>

                <thead>
                    <th>No</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Number</th>
                    <th>gender</th>
                    <th>City</th>
                    <th>Hobbies</th>
                </thead>

                {
                    users.map((u, index) => {
                        return (
                            <tr>
                                <td>{index}</td>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td>{u.number}</td>
                                <td>{u.gender}</td>
                                <td>{u.city}</td>
                                <td>{u.hobbies}</td>
                                <td><button className="btn btn-danger m-2" onClick={()=>{navigate(`/delete/${index}`)}}>Delete</button></td>
                            </tr>
                        )
                    })
                }

            </table>

        </div>
    )
}

export default UserList
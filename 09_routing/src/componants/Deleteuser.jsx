import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";


function Deleteuser() {
    const { id } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        let data = JSON.parse(localStorage.getItem('users'))
        let new_data = data.filter((e) => { return id != e.ID })
        console.log(new_data)
        localStorage.setItem('users', JSON.stringify(new_data))
        navigate('/userlist')
    }, [navigate, id])

    return (
        <>
            <h1>Delete Successfully</h1>
        </>
    )
}

export default Deleteuser
import React, { useState } from "react";
import axios from 'axios'
import { useEffect } from "react";
function Table() {
    const [data, setData] = useState([])
    const Api = "https://dummyjson.com/todos"

    const FetchData = async () => {
        let resp = await axios.get(Api)
        setData(resp?.data?.todos)
        console.log(resp.data.todos)
    }


    useEffect(() => {
        FetchData()
    }, [])


    return (
        <>

            <h3>Data Table</h3>
            <table border="2">

                <tbody>
                    <tr>
                        <th>No</th>
                        <th>Task</th>
                        <th>User Id</th>
                        <th>Completed</th>
                    </tr>
                    {
                        data.map((d) => {
                            return (
                                <tr key={d.id}>
                                    <td>{d.id}</td>
                                    <td>{d.todo}</td>
                                    <td>{d.userId}</td>
                                    <td>{d?.completed ? "Completed" : "Panding"}</td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </>
    )

}

export default Table
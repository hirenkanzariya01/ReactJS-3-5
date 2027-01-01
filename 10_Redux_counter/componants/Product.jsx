import React from "react";
import { useSelector } from "react-redux";


function Product() {

    let data = useSelector((state) => state.counter.count)
    console.log(data)

    return (
        <>
            <h2>Product Page {data}</h2>
        </>
    )

}
export default Product
import React from "react";
import '../App.css'
import Button from "./Button.jsx";

// function Card({name, price, dis, description, rating}) {
function Card(props) {
    return (
        <div className="card_componant">
            
            <h3>{props.name}</h3>

            <div className="p_d">
                <h4>Price :- ₹{props.price}</h4>
                <h4>Discount :- {props.dis}</h4>
            </div>

            <p>{props.description}</p>
            <Button r={props.rating} />
        </div>
    )

}
export default Card;
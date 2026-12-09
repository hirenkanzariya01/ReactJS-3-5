import React from "react";
function Card(props) {

    return (
        <div className="card" style={{ width: "300px" }}>
            <img src={props.img} className="card-img-top" alt="..." style={{height:'200px'}} />
            <div className="card-body">
                <h5 className="card-title">{props.title}</h5>
                <p className="card-text">{props.description}</p>
                <a href={props.link} className="btn btn-primary">Code</a>
            </div>
        </div>
    )

}
export default Card
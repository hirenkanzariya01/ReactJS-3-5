import React from "react";

function Hero() {


    return (
        <div id="carouselExample" className="carousel slide">
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src="image.jpg" className="d-block" alt="..." style={{width:'100vw', height:"80vh"}} />
                </div>
                <div className="carousel-item">
                    <img src="image_2.jpg" className="d-block  " alt="..." style={{width:'100vw' , height:"80vh"}}/>
                </div>
                <div className="carousel-item">
                    <img src="image_3.jpg" className="d-block  " alt="..." style={{width:'100vw' , height:"80vh"}} />
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    )
}

export default Hero;
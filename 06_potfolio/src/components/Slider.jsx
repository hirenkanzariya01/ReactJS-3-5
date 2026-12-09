import React from "react";

function Slider() {


    return (
        <>
            <div id="carouselExampleCaptions " className="carousel slide">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div>
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src="https://static.vecteezy.com/system/resources/thumbnails/067/054/194/small/laptop-displays-running-code-cybersecurity-is-important-blurred-lights-in-background-give-awareness-of-digital-security-information-technology-showing-programming-concept-data-safety-photo.jpeg" className="d-block w-100  " alt="slider 1 image" style={{ height: "90vh" }} />
                        <div className="carousel-caption d-none d-md-block">
                            <h1>Machine Learning & AI</h1>
                            <p>I build end-to-end machine learning solutions, from data preprocessing and feature engineering to model training, evaluation, and deployment. I focus on solving real-world problems with reliable, data-driven models.</p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvX5JIRz9IcLa9p8NZhZMKynoqkAeTdL2xEbf5M6rafz-svgLmgcGco96v&s=10" className="d-block w-100" alt="slider 2" style={{ height: "90vh" }} />
                        <div className="carousel-caption d-none d-md-block">
                            <h1>Full-Stack Development</h1>
                            <p>I build complete web applications with responsive frontends, scalable backends, database integration, and REST APIs. From interactive user interfaces to backend logic and deployment, I turn ideas into functional applications.</p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9MZTcCIkHfINxqPLdsT6QzgdQGvln6F8q3PHZ52I49FpuU4OGYji-Jj1f&s=10" className="d-block w-100" alt="slider 3" style={{ height: "90vh" }} />
                        <div className="carousel-caption d-none d-md-block">
                            <h5>Teaching & Technical Mentoring</h5>
                            <p>I teach Full-Stack Web Development and AI/ML, helping students understand programming concepts through practical examples and real-world projects. I guide learners in building applications, developing technical skills, and preparing for careers in technology..</p>
                        </div>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </>
    )

}

export default Slider;
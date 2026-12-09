import React from "react";
function Contact() {

    return (
        <div className="container my-5" id="contact">
            <h2 className=" text-center pb-5">Contact Me</h2>

            <div className=" d-flex justify-content-between">
                <div className="shadow-sm p-4">
                    <h5>Name : </h5>
                    <h6>Hiren Kanzariya</h6>
                </div>
                <div className="shadow-sm p-4">
                    <h5>Email :</h5>
                    <h6>Hiren@gmail.com</h6>
                </div >
                <div className="shadow-sm p-4">
                    <h5>Mobile :</h5>
                    <h6>+91 10000 00000</h6>
                </div>
                <div className="shadow-sm p-4">
                    <h5>Linkdin :- </h5>
                    <h6>hirenkanzariya</h6>
                </div>
            </div>
        </div>
    )
}

export default Contact
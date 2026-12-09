import React from "react";
import Card from "./Card";
function Work() {

    return (
        <div className="container" id="work">
            <h2 className="mt-5 text-center pb-5">My Work</h2>
            <div className="d-flex justify-content-between">
                <Card img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRJRylBRZAs9SRRYOHtyG4s3j8EqX83RwSQ3fJ6FdPlA&s=10" title="Funiture Website" description="Some quick example text to build on the card title and make up the bulk of the card’s content." link="https://github.com/hirenkanzariya01/brain-sprint" />

                <Card img="https://media.designrush.com/inspiration_images/1117628/conversions/10_d7f7f9b65567-preview-webp.webp" title="Gigital Agency Website" description="Some quick example text to build on the card title and make up the bulk of the card’s content." link="https://github.com/hirenkanzariya01/brain-sprint" />

                <Card img="https://ucarecdn.com/dc7842c3-92ca-48f4-a82e-35f427a4d981/-/resize/1800x//-/format/auto/-/quality/smart_retina/-/resize/742x/" title="Potfolio Website" description="Some quick example text to build on the card title and make up the bulk of the card’s content." link="https://github.com/hirenkanzariya01/brain-sprint" />
            </div>
        </div>
    )

}

export default Work
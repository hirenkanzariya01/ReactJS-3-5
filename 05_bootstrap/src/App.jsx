import React from "react";
import Card from "./componants/Card";
import Hero from "./componants/Hero";
function App() {


  return (
    <>
      <Hero />
      <div className="d-flex justify-content-between container mt-3">
        <Card />
        <Card />
        <Card />
      </div>

    </>
  )
}

export default App;
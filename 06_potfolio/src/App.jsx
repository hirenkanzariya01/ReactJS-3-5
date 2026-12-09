import React from "react";
import Header from "./components/Header";
import Slider from "./components/Slider";
import Work from "./components/Work";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
function App(){


  return (
    <div>
        <Header />
        <Slider />
        <Work />
        <Contact />
        <Footer />
    </div>
  )
}

export default App
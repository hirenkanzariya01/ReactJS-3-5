import React from "react";
import Form from './componants/Form.jsx'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./componants/Home.jsx";
import About from "./componants/About.jsx";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Form />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>



    </>
  )
}

export default App
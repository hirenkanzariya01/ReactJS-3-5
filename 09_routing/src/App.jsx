import React from "react";
import Form from './componants/Form.jsx'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import UserList from "./componants/UserList.jsx";
import Deleteuser from "./componants/Deleteuser.jsx";
import AdvHook from "./componants/AdvHook.jsx";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Form />} />
          <Route path="/userlist" element={<UserList />} />
          <Route path="/delete/:id" element={<Deleteuser />} />
          <Route path="/update/:id" element={<Form />} />
          <Route path="/hook" element={<AdvHook />} />

        </Routes>
      </BrowserRouter>

     


    </>
  )
}

export default App
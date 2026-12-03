import React from "react";
import Card from "./Componants/Card.jsx";


function App() {

  return (
    <div>
      <h1>Props in React JS</h1>
      <Card name="I phone 15" price="80000" dis="10%" description="best selling smart phone" rating=
        '150' />
      <Card name="Vivo y 11" price="12000" dis="12%" description="best camera phone under budget" rating='350' />
      <Card name="oppo x100" price="48000" dis="20%" description="best gamming smart phone" rating='410' />
    </div>
  )
}

export default App;
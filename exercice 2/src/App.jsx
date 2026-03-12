import React, { useState } from "react";

import StuffForm from "./components/StuffForm";
import StuffCard from "./components/StuffCard";

const INITIAL_STUFFS = [
  {
    name: "Banana",
    price: 54.5,
  },
  {
    name: "Computer",
    price: 100.5,
  },
  {
    name: "Table",
    price: 60,
  },
];

export default function App() {
  const [stuffs, setStuffs] = React.useState(INITIAL_STUFFS);
  const [name,setName]=useState(0);
  const [price,setPrice]=useState(0);

  const handleAddNew=(e)=>{
    setStuffs([...stuffs,{name,price}]);
    console.log(`A new object named ${name}, price ${price}$ will be added to the list`);
  }


  return (
    <>
      <header>
        <h1>My Stuff</h1>
      </header>

      <StuffForm setName={setName} setPrice={setPrice} handleAdd={handleAddNew}></StuffForm>
      
      <div className="stuff-list">
        {stuffs.map((stuff, index) => (
          <StuffCard key={index} name={stuff.name} price={stuff.price} />
        ))}
      </div>
    </>
  );
}

import React, { useState, useEffect } from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [toys, setToys] = useState([]);


  function handleClick() {
    setShowForm((showForm) => !showForm);
  }
  
  function handleAddToy(newToy) {
    setToys((toys) => [...toys, newToy]);
  }

  function handleDeleteToy(id) {
    fetch(`http://localhost:3001/toys/${id}`, {
      method: "DELETE",
    })
    .then(() => {
      setToys((toys) => 
      toys.filter((toy) => toy.id !==id));
    });
  }

  function handleLikeToy(id) {
    const toy= toys.find((toy) => toy.id === id);
    const newLikes = toy.likes + 1
    
    fetch(`http://localhost:3001/toys/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        likes: newLikes,
      }),
    })
    .then((response) => response.json())
    .then((updatedToy) => {
      setToys((toys) => toys.map((toy) => toy.id === updatedToy.id ? updatedToy: toy));
    });
      e.target.reset();
  }

  useEffect(() => {
    fetch("http://localhost:3001/toys")
      .then((response) => response.json())
      .then((data) => setToys(data));
  }, []);

  return (
    <>
      <Header />
      {showForm ? <ToyForm onAddToy= {handleAddToy} /> : null}
      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>
      <ToyContainer toys= {toys} onDeleteToy= {handleDeleteToy} onLikeToy = {handleLikeToy} />
    </>
  );
}

export default App;

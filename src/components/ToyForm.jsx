import React from "react";

function ToyForm({onAddToy}) {

  function handleSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const name = form.elements.name.value;
    const image = form.elements.image.value;

    if(!name || !image) {
      alert("Please enter a toy name and image URL");
      return;
    }

    const newToy= {
      name: name,
      image: image,
      likes: 0,
    };

    fetch("http://localhost:3001/toys", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newToy),
    })
    .then((response) => response.json())
    .then((data) => onAddToy(data));
    e.target.reset();
  }

  return (
    <div className="container">
      <form className="add-toy-form" onSubmit={handleSubmit}>
        <h3>Create a toy!</h3>
        <input
          type="text"
          name="name"
          placeholder="Enter a toy's name..."
          className="input-text"
        />
        <br />
        <input
          type="text"
          name="image"
          placeholder="Enter a toy's image URL..."
          className="input-text"
        />
        <br />
        <input
          type="submit"
          name="submit"
          value="Create New Toy"
          className="submit"
        />
      </form>
    </div>
  );
}

export default ToyForm;

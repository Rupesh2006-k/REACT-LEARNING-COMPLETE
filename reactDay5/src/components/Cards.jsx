import React from "react";

const Cards = (props) => {
  const { name, age, city, profession, img } = props.user; // destructure user object
  return (
    <div className="container">
      <div id="box">
        <img src={img} alt={name} />
        <h3>Name: {name}</h3>
        <h3>Age: {age}</h3>
        <h3>City: {city}</h3>
        <h3>Profession: {profession}</h3>
      </div>
    </div>
  );
};

export default Cards;

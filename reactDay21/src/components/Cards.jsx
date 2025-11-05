/** @format */

import React from "react";

const Cards = ({ ansData }) => {
    
  return (
    <>
      {ansData.map((elem, idx) => {
        return (
          <div
          key={idx}
          className="flex flex-col gap-5 p-5 text-xl border rounded w-fit">
            <img src={elem.image} alt="" className="rounded-full h-14 w-14 " />
            <h1>Name : {elem.name}</h1>
            <p>Profeshion : {elem.profession}</p>
            <p>Emainl : {elem.email}</p>
          </div>
        );
      })}
    </>
  );
};

export default Cards;

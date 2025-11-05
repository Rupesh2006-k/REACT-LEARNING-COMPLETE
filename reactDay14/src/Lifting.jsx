import React from "react";

const Lifting = ({ setTexts }) => {
  
  return (
    <div>
      <h2>Lifting</h2>
      <input
        type="text"
        placeholder="Type something..."
        onChange={(e) => setTexts(e.target.value)} 
      />
    </div>
  );
};

export default Lifting;

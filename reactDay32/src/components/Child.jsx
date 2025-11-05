// Child.js
import React from "react";
import "../index.css";

// ✅ React.memo prevents unnecessary renders if props don't change
const Child = React.memo(({ clicked, handle }) => {
  console.log("Child is rendering 🧒");

  return (
    <div>
      <button onClick={handle}>{clicked}</button>
    </div>
  );
});

export default Child;

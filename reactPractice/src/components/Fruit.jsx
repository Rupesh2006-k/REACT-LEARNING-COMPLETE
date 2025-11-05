// import React from "react";

// const Fruit = ({ list, com }) => {
//   return (
//     <div>
//       <h2>Fruits List:</h2>
//       <ul>
//         {list.map((item, index) => (
//           <li key={index}>{item}</li>
//         ))}
//       </ul>

//       <h2>Product Details:</h2>
//       <p>Name: {com.name}</p>
//       <p>Price: {com.price}</p>
//       <p>Brand: {com.brand}</p>
//     </div>
//   );
// };

// export default Fruit;

import React from "react";

const Fruit = (props) => {
  return (
    <div>
      {props.list.map(function (a, idx) {
        return <h1 key={idx}>{a}</h1>;
      })}
    </div>
  );
};

export default Fruit;

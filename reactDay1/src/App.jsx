/** @format */

// import React, { useState } from 'react'

// const App = () => {
// let sub = (dets) =>{
//   dets.preventDefault();
//   console.log("hello");

// }

//   return (
//     <div>
//       <form onSubmit={(dets)=>{
//         sub(dets)
//       }}>
//         <input type="text" placeholder='Enter your name'/>
//         <button>Submit</button>
//       </form>
//     </div>
//   )
// }

// export default App

// two way binding

// import React, { useState } from "react";

// function App() {
//   const [first, setfirst] = useState("");

//   let sub = (e) => {
//     e.preventDefault();
//     setfirst(" ");
//   };
//   return (
//     <div>
//       <form
//         onSubmit={(e) => {
//           sub(e);
//           console.log(first);
//         }}
//       >
//         <input
//           value={first}
//           onChange={(e) => {
//             setfirst(e.target.value);

//             console.log(first);
//           }}
//           type="text"
//           placeholder="Enter your name"
//         />
//         <button> Submit</button>
//       </form>
//     </div>
//   );
// }

// export default App;


import React, { useState } from 'react'


const App = () => {

const [a, seta] = useState('')

let submit = (dets) =>{
  dets.preventDefault()
  seta('')
}

  return (
    <>
      <form onSubmit={(dets)=>{
        submit(dets);
        console.log(a);
        
      }}>
        <input 
        value={a}
        onChange={(e)=>{
          seta(e.target.value);
        }}
        type="text" 
        placeholder='Enter your name' 
        />
        <button>Submit</button>
      </form>
    </>
  )
}

export default App
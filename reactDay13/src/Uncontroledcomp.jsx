// /** @format */

// import React from "react";

// const Uncontroledcomp = () => {
//   let submit = (e) => {
//     e.preventDefault();
//     let pass = document.querySelector("#pass").value;
//     let name = document.querySelector("#nam").value;
//     console.log(name, pass);
//   };
//   return (
//     <div>
//       Uncontroledcomp
//       <form onSubmit={submit}>
//         <input type="text" placeholder="Enter name" id="nam" /> 
//         <br />
//         <br />
//         <input type="password" placeholder="Password" id="pass" />
//         <br />
//         <br />
//         <button onClick={submit}>Submit</button>
//       </form>
//     </div>
//   );
// };

// export default Uncontroledcomp;


import React, { useRef } from 'react'

const Uncontroledcomp = () => {

    let nameRef = useRef(null);
    let passRef = useRef(null);

    function submitkaro(dets){
        dets.preventDefault();
        let userName = nameRef.current.value;
        let usePass = passRef.current.value;
        console.log(userName , usePass);
        
    }

  return (
    <div>
        <form  onSubmit={submitkaro}>
            <input ref={nameRef} type="name" placeholder='enter name' /><br /><br />
            <input type="password"ref={passRef} placeholder='password '  /><br /><br />
            <button>Submit</button><br /><br />
        </form>

    </div>
  )
}

export default Uncontroledcomp
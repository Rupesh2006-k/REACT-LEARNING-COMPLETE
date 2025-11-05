import React, { useState } from 'react'

const Getinpuit = () => {

    const [text, settext] = useState('');

    function inpvalue(dets){
  console.log(dets.target.value);
  settext(dets.target.value)
    }
  return (
    <div>
        <input value={text} onChange={inpvalue} type="text" placeholder='enter your name' /> <br /><br />
        <button onClick={()=>{settext('')}}> Clear</button> <br />
        <h1>Value : {text} </h1>
    </div>
  )
}

export default Getinpuit

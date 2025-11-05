import React, { useRef } from 'react'

const Useref = () => {
    const first = useRef(0);

    let counter = () =>{
        first.current += 1 ;
        console.log(first.current);
        
    }
  return (
    <div>
      <button  onClick={counter}>Click</button>
    </div>
  )
}

export default Useref

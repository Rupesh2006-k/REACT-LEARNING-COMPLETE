import React from 'react'

const Child = ({handle}) => {
  console.log("Chiled rendered ");
  
  return (
    <div>
 <button onClick={handle}>Explore</button>

    </div>
  )
}

export default React.memo(Child)
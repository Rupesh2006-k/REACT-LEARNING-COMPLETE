// import React, { useState } from 'react'

// const Counter = () => {
//  let [first, setfirst] = useState(0)
//  console.log(`component is rendered ${first}`);
 
//  function abc(){
//      setfirst(first+ 1)
//      console.log(` count ${first}`);
     
//  }


//     return (
//     <div>Counter
//  <h1>counter : {first}</h1>
//  <button className='px-2 py-3 bg-red-500 rounded' onClick={abc}>ocunte increse</button>


//     </div>
//   )
// }

// export default Counter

import React, { useState } from 'react'

const Counter = () => {
  const [count, setCount] = useState(0)

  console.log(`Component is rendered. Current value: ${count}`)

  function handleIncrement() {
    // callback form use karo taaki hamesha latest value mile
    setCount(prev => {
      const updated = prev + 1
      console.log(`Button clicked. Updated value: ${count}`)
      return updated
    })
  }

  return (
    <div>
      <h1>Counter : {count}</h1>
      <button
        className='px-2 py-3 bg-red-500 rounded'
        onClick={handleIncrement}
      >
        Count Increase
      </button>
    </div>
  )
}

export default Counter

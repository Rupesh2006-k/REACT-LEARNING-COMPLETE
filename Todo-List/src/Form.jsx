import React, { useEffect, useState } from 'react'

const Form = () => {
  let [count, setcount] = useState(0)

  useEffect(() => {
    console.log("Count change hua:", count)
  }, [count])   // sirf count badalne pe chalega

  function abc() {
    setcount(prev => prev + 1)  // correct increment
  }

  return (
    <div>
      <h1> Count : {count}</h1>
      <button onClick={abc}>Add count</button>
    </div>
  )
}

export default Form

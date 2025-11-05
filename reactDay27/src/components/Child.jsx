import React, { useEffect, useState } from 'react'

const Child = () => {
  const [first, setFirst] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setFirst(prev => prev + 1) // use functional update ✅
      console.log("Run");
      
    }, 1000)

    return () => {clearInterval(interval)
      console.log("Stop");
      
    } // cleanup ✅
  }, []) // empty dependency array ✅

  return (
    <div>
      Child
      <h1>{first}</h1>
    </div>
  )
}

export default Child

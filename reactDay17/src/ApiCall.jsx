import React, { useEffect, useState } from 'react'

const App = () => {
  const [res, setRes] = useState([])

  useEffect(() => {
    ans()
  }, [])

  async function ans() {
    let response = await fetch('http://localhost:3000/developers')
    let data = await response.json()
    setRes(data)
  }

  return (
    <div>
      {res.map((elem, idx) => (
        <div key={idx}>{elem.name}
        <h1>{elem.age}</h1>
        <h1>{elem.skills}</h1>
        <h1>{elem.experience}</h1>
        
        </div>  
      ))}
    </div>
  )
}

export default App

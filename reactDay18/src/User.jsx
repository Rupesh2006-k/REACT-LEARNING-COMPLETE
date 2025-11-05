import React from 'react'

const User = () => {
  return (
    <div>User
        
    </div>
  )
}

export default User

/*
import React, { lazy, useState } from 'react'
import { Suspense } from 'react'
// import User from './User'
let User = lazy(()=>import('./User'))
const App = () => {
  const [load, setload] = useState(false)    
  return (
  <div>
    <h1>lazy loading</h1>
    <button onClick={()=>setload(true)}>loading</button>
{
  load? <User/>:null
}

{/* {
  load?<Suspense fallback={<h1>Lorem ipsum dolor sit amet.</h1>}><User/></Suspense>:null
} }


    </div>

  )
}

export default App
*/
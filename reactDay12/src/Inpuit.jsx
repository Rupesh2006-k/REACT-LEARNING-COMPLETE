import React from 'react'

const App = () => {
 
  let arr = ["Apple" , "Banana" , "orange"]
 

  function alt(itm){
    alert(`you clicked on : ${itm}`)
  }
  return (
    <div>
      
      {arr.map(function(elem , idx){
        return <div key={idx}>
           <span>{elem}</span>
          <button onClick={()=>alt(elem)}>Click</button>
        </div>
      })}
    </div>
  )
}

export default App

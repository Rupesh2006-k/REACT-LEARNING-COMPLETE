import React from 'react'

const Student = (props) => {
    console.log(props);
    
  return (
    <div>

        <h1>Name :{props.name} </h1>
        <h1>Age : {props.age}</h1>
        <h1>City : {props.city} </h1>
    </div>
  )
}

export default Student
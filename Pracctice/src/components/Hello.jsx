import React from 'react'

const Hello = (props) => {
  return (
    <div>

        <div id="box">
            <h1>  Name : {props.name}</h1>
            <h1>  Age : {props.Age}</h1>
            <h1>  City : {props.City}</h1>
        </div>
    </div>
  )
}

export default Hello
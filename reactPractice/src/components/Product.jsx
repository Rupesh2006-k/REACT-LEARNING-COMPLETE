import React from 'react'

const Product = ({name , Age , city,learning}) => {
    // const Product = (props) => {
  
    return (
  <>
   <div id="container">
    <h1>Name : {name}</h1>
    <h1>Age : {Age}</h1>
    <h1>Learning : {learning}</h1>
    <h1>City: {city}</h1>
   </div>
   {/* <div id="container">
    <h1>Name : {props.name}</h1>
    <h1>Age : {props.Age}</h1>
    <h1>Learning : {props.learning}</h1>
    <h1>City: {props.city}</h1>
   </div> */}
  
  </>

)
}

export default Product
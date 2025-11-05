import React from 'react'
import Ex2 from './Ex2'

const Ex1 = (props) => {
  return (
<>
    <div>Example1 the name is  {props.name}</div>
   <Ex2 kuch= {props.name}/>
</>
)
}

export default Ex1
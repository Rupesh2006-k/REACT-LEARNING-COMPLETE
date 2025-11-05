import React from 'react'
import Props from './Props';

const PropsMain = () => {
    let obj = {a:"hero" , b:"kuch" , c:"hai"}
    let arr = ["Rupesh" , "KavitaBhai","Aryan Bhaiya" , "Sharthak Bhaiya"];
    return (
        <div>
        <Props option = {arr} result = {obj}/>


    </div>
  )
}

export default PropsMain
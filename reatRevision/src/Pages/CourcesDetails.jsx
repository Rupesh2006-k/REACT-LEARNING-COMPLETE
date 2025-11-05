import React from 'react'
import { useParams } from 'react-router-dom'

const CourcesDetails = () => {

    let {id} = useParams()
    console.log(id);
    
  return (
    <div>CourcesDetails

        <h1> Id : {id}</h1>
    </div>
  )
}

export default CourcesDetails
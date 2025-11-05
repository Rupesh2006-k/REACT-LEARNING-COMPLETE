import React, { useId } from 'react'

const Useid = () => {
  const id = useId();
  return (
    <div>{id}</div>
  )
}

export default Useid
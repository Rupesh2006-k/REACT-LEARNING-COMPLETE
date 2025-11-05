import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { rupesh, aswin, updaterName } from '../StorageRoom/roomSlice'

const Acom = () => {
  const dispatch = useDispatch()
  const select = useSelector((state) => state.userName.value)
  console.log(select)

  let names = "hanuman jii"
  

  return (
    <div>
      Acom
      <button onClick={() => dispatch(rupesh())}>Rupesh</button>
      <button onClick={() => dispatch(aswin())}>Aswin</button>
      <button onClick={() => dispatch(updaterName(names))}>Send Hanuman</button> {/* ✅ payload */}
    </div>
  )
}

export default Acom

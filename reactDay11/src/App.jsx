import React from 'react'
import { ToastContainer, toast } from 'react-toastify';

const App = () => {

  let getmsg =()=>{
    toast.warn('🦄 Wow so easy!', {
position: "bottom-left",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",
});
  }
  return (
    <div>App
      <button onClick={getmsg}>Get Tostify</button>
         <ToastContainer />
    </div>
  )
}

export default App


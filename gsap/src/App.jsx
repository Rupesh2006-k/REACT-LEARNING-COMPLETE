import React, { useRef } from 'react'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'

const App = () => {

  let gsapRefrence = useRef();

  useGSAP(()=>{
    gsap.to(gsapRefrence.current , {
      x:500,
      y:100,
      duration:2,
      delay:1,
      rotate:500
    })
  })


  return (
    <div ref={gsapRefrence} className='box'>App</div>
  )
}

export default App
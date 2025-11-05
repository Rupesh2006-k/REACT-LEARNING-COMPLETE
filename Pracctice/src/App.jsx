import React from 'react'
import Hello from './components/Hello'
import Counter from './components/Counter'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import { useContext } from 'react'
import { DataContext } from './Contexts/Contextapi'



const App = () => {

 let ans = useContext(DataContext)
console.log(ans);



  return (
    <>
<h1>this is app.js {ans}</h1>
<Home/>
<Header/>
<Footer/>
    </>
  )
}

export default App
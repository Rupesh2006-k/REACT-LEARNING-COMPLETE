import React from 'react'
import Form from './Form';
import State from './State';
import LikeButton from './LikeButton';
import Counter from './Counter';

const App = () => {
  
  function hello(){
    console.log("Hello");
    
  }

  function para(){
    console.log("moue over");
    
  }

  function double(){
    console.log("double click hua ");
    
  }
  return (
    <div>App

      <Counter/>
      {/* <LikeButton/> */}
      {/* <State/> */}
    
      {/* <div><button onClick={hello}>Click here</button>
      <p onMouseOver={para}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quo a deleniti fuga, ullam quae minus provident? Laboriosam vel recusandae sit, in unde natus repellendus qui totam voluptas temporibus inventore impedit quia voluptatibus assumenda hic voluptatem saepe accusamus cum animi dicta suscipit modi. Velit explicabo molestiae tempora placeat veniam esse nam!</p>
       <button onDoubleClick={double}>Double click</button>
      </div> */}

       {/* <Form/>       */}
    </div>
  )
}

export default App
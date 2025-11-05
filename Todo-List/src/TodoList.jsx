/** @format */

import React, { useState } from "react";

const TodoList = () => {
  let [todo, setTodo] = useState([]); // ye ek array hai jisme li's ka data store ho raha hia
  let [newTodo, setNewTodo] = useState(""); // ye input ki value lata hai or li's me update kar ke save karta hai

  let addTask = () => {
    // ye button ke click pr work karta hai jab button pr click hota hai  toh ek li create hiti hai or input ki value us li me save kar deta ahi
    if (newTodo.trim() === "") return;
    setTodo([...todo, newTodo]);
    setNewTodo("");
  };

  let updateTodo = (e) => {
    // ye function inpute se value leta hai or new task me add karta hai
    setNewTodo(e.target.value);
  };

  // delet button task 
  let Delet = (idx)=>{

 let filterArray =  todo.filter((_,index)=> index !== idx);
  setTodo(filterArray);
  }

 // uppercase button
  let makeUppercase = (idx) => {
    let updatedArray = todo.map((task, index) =>
      index === idx ? task.toUpperCase() : task
    );
    setTodo(updatedArray);
  };

  return (
    <div>
      <input
        type="text "
        onChange={updateTodo}
        value={newTodo}
        placeholder="Enter a new task "
      />
      <button onClick={addTask}>Add Task</button>
      <br />
      <ul>
        {todo.map((task, idx) => (
          <li key={idx}>{task} {"  "} <button onClick={()=> Delet(idx)}> Delet Task </button>
           <button onClick={() => makeUppercase(idx)}>Uppercase</button></li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;

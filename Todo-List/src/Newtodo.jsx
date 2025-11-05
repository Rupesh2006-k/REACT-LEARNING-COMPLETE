import React, { useState } from 'react'

const Newtodo = () => {
  let [task, setTask] = useState([])
  let [newTodo, setNewTodo] = useState('')

  let addTodo = () => {
    if (newTodo.trim() === '') return
    setTask([...task, newTodo])
    setNewTodo('')
  }

  let updateTodo = (e) => {
    setNewTodo(e.target.value)
  }

  // ❌ Delete function
  let deleteTodo = (idx) => {
    // index ke basis pe filter karenge
    let updatedTasks = task.filter((_, i) => i !== idx)
    setTask(updatedTasks)
  }

  return (
    <div>
      <input
        type="text"
        onChange={updateTodo}
        placeholder="Enter a task"
        value={newTodo}
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {task.map((todo, idx) => (
          <li key={idx}>
            {todo}{' '}
            <button onClick={() => deleteTodo(idx)}>❌ Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Newtodo

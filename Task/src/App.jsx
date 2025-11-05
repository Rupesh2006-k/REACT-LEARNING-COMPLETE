/** @format */

import React, { useState } from "react";

const App = () => {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState([]);

  let addTask = (e) => {
    e.preventDefault();
    if (text.trim() === "") return; // empty task avoid
    setTasks([...tasks, text]);
    setText("");
  };

  let deleteTask = (idx) => {
    setTasks(tasks.filter((_, i) => i !== idx));
  };

  return (
    <div className="p-8">
      <form onSubmit={addTask}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          type="text"
          className="border border-zinc-600 px-4 py-1"
          placeholder="Enter Task"
        />
        <button
          type="submit"
          className="m-3 rounded text-white bg-green-500 p-1"
        >
          Add Task
        </button>
      </form>

      <div className="w-[350px] bg-zinc-100 p-3 ">
        <ul>
          {tasks.map((elem, idx) => {
            return (
              <li key={idx} className="flex justify-between mb-2">
                <p>{elem}</p>
                <button
                  onClick={() => {
                    deleteTask(idx);
                  }}
                  className="bg-red-400 rounded p-1 text-white"
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default App;

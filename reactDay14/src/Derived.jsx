import React, { useState } from "react";

const Derived = () => {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState("");

  const addUser = () => {
    const trimmed = newUser.trim();
    if (!trimmed) return; // empty/space-only avoid
    setUsers((prev) => [...prev, trimmed]);
    setNewUser("");
  };

  return (
    <div>
      <h1>Total users: {users.length}</h1>
      <h1>Last user: {users[users.length - 1] || "N/A"}</h1>
      <h1>Unique users: {new Set(users).size}</h1>

      <input
        type="text"
        placeholder="Enter user name"
        value={newUser}
        onChange={(e) => setNewUser(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addUser()} // enter press = add
      />
      <button onClick={addUser}>Add user</button>

      {users.map((elem, idx) => (
        <p key={elem + idx}>{elem}</p>
      ))}
    </div>
  );
};

export default Derived;

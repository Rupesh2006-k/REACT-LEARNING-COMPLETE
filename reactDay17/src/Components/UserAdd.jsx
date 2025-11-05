import React, { useState } from "react";

const UserAdd = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [skills, setSkills] = useState("");

  async function handleApi() {
    let raw = await fetch("http://localhost:3000/developers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age: Number(age), skills   }),
    });
    let res = await raw.json();
    console.log(res);
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleApi();
        }}
      >
        <br />
        <br />
        <input
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Enter user name"
        />
        <br />
        <br />
        <input
          onChange={(e) => setAge(e.target.value)}
          type="number"
          placeholder="Enter user age"
        />
        <br />
        <br />
        <input
          onChange={(e) => setSkills(e.target.value)}
          type="text"
          placeholder="Enter user skills"
        />
        <br />
        <br />
        <button type="submit">Add User</button>
      </form>
    </div>
  );
};

export default UserAdd;

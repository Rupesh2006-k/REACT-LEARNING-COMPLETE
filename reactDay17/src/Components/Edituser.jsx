/** @format */

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Edituser = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [skills, setSkills] = useState("");
  let { id } = useParams();
  useEffect(() => {
    getdata();
  }, []);

let getdata = async () => {
  let url = "http://localhost:3000/developers/" + id;
  let raw = await fetch(url);
  let result = await raw.json();
  console.log(result);

  setName(result.name)
  setAge(result.age)
  setSkills(result.skills)
};


  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
        getdata()
        }}
      >
        <br />
        <br />
        <input
          onChange={(e) => setName(e.target.value)}
          type="text"
          value={name}
          placeholder="Enter user name"
          />
        <br />
        <br />
        <input
          onChange={(e) => setAge(e.target.value)}
          value={age}
          type="number"
          placeholder="Enter user age"
          />
        <br />
        <br />
        <input
          onChange={(e) => setSkills(e.target.value)}
          type="text"
          value={skills}
          placeholder="Enter user skills"
        />
        <br />
        <br />
        <button type="submit">Updated</button>
      </form>
    </div>
  );
};

export default Edituser;

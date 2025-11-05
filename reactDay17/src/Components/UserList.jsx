/** @format */

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const UserList = () => {
  const [res, setRes] = useState([]);
  let url = 'http://localhost:3000/developers'
 const navigate = useNavigate();
  
  useEffect(() => {
    ans();
  }, []);
  async function ans() {
    let response = await fetch(url);
    let data = await response.json();
    setRes(data);
  }

const deleteuser = async (id) => {
  let response = await fetch(url + "/" + id, {
    method: "DELETE",
  });

  if (response.ok) {
    alert("Deleted");
    ans();
  } else {
    alert("Error deleting user");
  }
};

let edituser = () =>{
  navigate("/edit");
  
}
  
  return (
    <div>
      {res.map((elem, idx) => (
 
         <div key={idx}>
          <p>
            <b>Name : </b>
            {elem.name}
          </p>
          <p>
            <b>Age : </b>
            {elem.age}
          </p>
          <p>
            <b>Skills : </b>
            {elem.skills}
          </p>
          <button  onClick={()=>deleteuser(elem.id)}>Delete</button>
          <button  onClick={()=>edituser(elem.id)}>Edit</button>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default UserList;

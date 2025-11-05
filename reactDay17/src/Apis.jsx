/** @format */

import React, { useEffect, useState } from "react";

const App = () => {
  const [ans, setans] = useState([]);

async function getdata() {
    let url = "https://jsonplaceholder.typicode.com/posts";
    let response = await fetch(url);
    response =await response.json();
    console.log(response);
    setans(response)
  }
  useEffect(() => {
    getdata();
  }, []);

  return <div>
    {
      ans.map((elem , idx)=>{
        return <div key={idx}>
          <h1>{elem.title}</h1>
          <p>{elem.body}</p>
          <p>{elem.id}</p>
        </div>
      })
    }
  </div>;
};

export default App;

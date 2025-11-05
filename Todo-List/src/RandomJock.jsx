/** @format */

import React, { useEffect, useState } from "react";

const RandomJock = () => {
  const [jock, setjock] = useState({});
  let url = `https://v2.jokeapi.dev/joke/Programming`;

  // Button click pe joke fetch
  const getjock = async () => {
    let raw = await fetch(url);
    let result = await raw.json();
    console.log(result);
    setjock(result);
  };

  // Page load hote hi ek joke fetch
  useEffect(() => {
    getjock();
  }, []);

  return (
    <div>
      {/* JokeAPI me do type ke jokes hote hain: single ya twopart */}
      {jock.type === "single" ? (
        <p>{jock.joke}</p>
      ) : (
        <>
          <p>{jock.setup}</p>
          <p>{jock.delivery}</p>
        </>
      )}
      <p>Category: {jock.category}</p>
      <button onClick={getjock}>Get Joke</button>
    </div>
  );
};

export default RandomJock;






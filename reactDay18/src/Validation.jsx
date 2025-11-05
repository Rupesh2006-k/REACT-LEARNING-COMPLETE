/** @format */

import React, { useState } from "react";

const Validation = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [pass, setPass] = useState("");
  const [passerror, setpassError] = useState("");

  let handlename = (dets) => {
    const value = dets.target.value;
    setEmail(value);

    // simple email check (minimum length)
    if (value.length >= 5 && value.includes("@")) {
      setError(""); // no error
    } else {
      setError("Invalid email");
    }
  };

  let handlepass = (dets) => {
    const value = dets.target.value;
    setPass(value);

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordRegex.test(value)) {
      setpassError(
        "Password must be at least 8 characters long and include at least one letter and one number"
      );
    } else {
      setpassError(""); // no error
    }
  };

  // condition for disabling button
  const isDisabled = error !== "" || passerror !== "" || email === "" || pass === "";

  return (
    <div>
      <input type="text" placeholder="Enter email" onChange={handlename} />
      <br />
      <span className="error">{error}</span>
      <br />
      <br />
      <input type="password" placeholder="Enter password" onChange={handlepass} />
      <br />
      <span className="error">{passerror}</span>
      <br />
      <br />
      <button disabled={isDisabled}>Login</button>
    </div>
  );
};

export default Validation;

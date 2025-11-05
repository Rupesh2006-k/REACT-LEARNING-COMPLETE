/** @format */
import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [password, setPassword] = useState("");
  const [passError, setPassError] = useState("");

  // email validation
  const handleEmail = (e) => {
    const value = e.target.value;
    setEmail(value);

    const emailRegex = /\S+@\S+\.\S+/; // simple check
    if (!emailRegex.test(value)) {
      setEmailError("❌ Please enter a valid email");
    } else {
      setEmailError("");
    }
  };

  // password validation
  const handlePassword = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (value.length < 6) {
      setPassError("❌ Password must be at least 6 characters");
    } else {
      setPassError("");
    }
  };

  // disable button
  const isDisabled =
    emailError !== "" || passError !== "" || email === "" || password === "";

  return (
    <div style={{ margin: "50px", textAlign: "center" }}>
      <h2>Login / Signup</h2>

      <input
        type="text"
        placeholder="Enter email"
        value={email}
        onChange={handleEmail}
      />
      <br />
      <span style={{ color: "red" }}>{emailError}</span>
      <br />
      <br />

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={handlePassword}
      />
      <br />
      <span style={{ color: "red" }}>{passError}</span>
      <br />
      <br />

      <button disabled={isDisabled}>Login</button>
    </div>
  );
};

export default Login;

/** @format */

import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import Users from "./components/Users";
const App = () => {
  const [formData, setformData] = useState({
    FullName: "",
    Email: "",
    password: "",
    conforimPassword: "",
  });

  const [error, seterror] = useState("");
  const [users, setUsers] = useState([]);

  let changes = (e) => {
    let { name, value } = e.target;

    setformData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const SubmitHandler = (e) => {
    e.preventDefault();

    if (formData.password.length < 8) {
      seterror("please enter right passowrd it must contanin 8 character ");
      return;
    }

    if (formData.password !== formData.conforimPassword) {
      seterror("please enter conform  correct");
      return;
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
      seterror("Your  must contain at least one special character");
      return;
    }
    if (!/[A-Z]/.test(formData.password)) {
      seterror("Your password must contain at least one Capital letter");
      return;
    }

    setUsers((prevuser) => [
      ...prevuser,
      {
        FullName: formData.FullName,
        Email: formData.Email,
        password: formData.password,
        conforimPassword: formData.conforimPassword,
      },
    ]);
    seterror("");
    setformData({
      FullName: "",
      Email: "",
      password: "",
      conforimPassword: "",
    });
    toast.success("login successful ! ✅🌟", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-900">
      <div className="w-full max-w-md p-8 py-[4%] bg-white rounded-lg shadow-lg">
        {/* Title */}
        <h2 className="mb-6 text-2xl font-bold text-center">
          Create an Account
        </h2>

        {/* Form */}
        <form
          onSubmit={(e) => {
            SubmitHandler(e);
          }}
          className="space-y-4"
        >
          <input
            type="text"
            name="FullName"
            placeholder="Enter Name"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.FullName}
            onChange={changes}
          />

          <input
            type="email"
            name="Email"
            placeholder="Enter Your Email"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.Email}
            onChange={changes}
          />

          <input
            type="text"
            name="password"
            placeholder="Enter Password"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.password}
            onChange={changes}
          />

          <input
            type="text"
            name="conforimPassword"
            placeholder="Confirm Password"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.conforimPassword}
            onChange={changes}
          />
          {error && <p className="text-center text-red-400">{error}</p>}
          <button
            type="submit"
            className="w-full py-2 text-white transition bg-blue-600 rounded-md hover:bg-blue-700"
          >
            Submit
          </button>
          <ToastContainer />
        </form>

        {/* Footer Text */}
        <p className="mt-4 text-sm text-center text-gray-600">
          By registering, you agree to our{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Terms & Conditions
          </a>{" "}
          and{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Privacy Policy
          </a>
          .
        </p>
      </div>
      {users.map(function (elem, idx) {
        return <Users key={idx} elem={elem} />;
      })}
    </div>
  );
};

export default App;

/** @format */

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { manuplate } from "../store/UserSlice";
const User = () => {
  let  userss  = useSelector((state) => state.users.user);
  let dispatch = useDispatch();

  let handleDelete = (i) => {
    // console.log(i);
    dispatch(manuplate(i));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-gray-800 bg-gray-100">
      <h1 className="mb-6 text-3xl font-bold">🔥 User List</h1>

      <ul className="p-6 bg-white rounded-lg shadow-md w-80">
        {userss.map((e, i) => (
          <li
            key={i}
            className="py-2 text-center transition border-b border-gray-200 hover:bg-gray-50"
          >
            {e}
            <span
              className="text-2xl font-bold text-red-400"
              onClick={() => handleDelete(i)}
            >
              X
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default User;


import React from "react";
import axios from "axios";
const Instance = axios.create({
  baseURL: "https://fakestoreapi.com/",
});

export default Instance;

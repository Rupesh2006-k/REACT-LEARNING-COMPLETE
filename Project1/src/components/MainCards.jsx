/** @format */

import React from "react";
import { motion } from "motion/react";

const MainCards = ({ data, constraintRef }) => {
  return (
    <motion.div drag dragConstraints={constraintRef} className="mainCard  ">
      <div className="profile">
        <img src={data.image} alt={data.name} />
      </div>
      <h1>Name : {data.name}</h1>
      <h3>Profession : {data.profession}</h3>
      <h3>Age : {data.age}</h3>
      <p>{data.description}</p>
    </motion.div>
  );
};

export default MainCards;

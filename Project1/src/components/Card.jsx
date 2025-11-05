/** @format */

import React, { useRef } from "react";
import MainCards from "./MainCards";

const Card = () => {
  let user = [
    {
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      name: "Emily Stone",
      age: 34,
      profession: "UX Designer",
      description:
        "Specializes in user-centered design and improving user experiences across mobile and web platforms.",
    },
    {
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      name: "Michael Brooks",
      age: 41,
      profession: "Project Manager",
      description:
        "Experienced in leading cross-functional teams and delivering projects on time and under budget.",
    },
    {
      image: "https://randomuser.me/api/portraits/men/33.jpg",
      name: "Liam Nguyen",
      age: 36,
      profession: "Cybersecurity Specialist",
      description:
        "Focuses on keeping digital systems secure with years of experience in ethical hacking and risk mitigation.",
    },
  ];

  const first = useRef(null);

  return (
    <div
      id="cardContanier"
      ref={first}
      className="relative "
    >
      {user.map((elem, idx) => {
        return <MainCards data={elem} key={idx} constraintRef={first} />;
      })}
    </div>
  );
};

export default Card;

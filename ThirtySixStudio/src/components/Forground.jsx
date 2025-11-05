/** @format */

import React, { useRef } from "react";
import Cards from "./Cards";


const Forground = () => {
  let refs = useRef(null)
  let data =[
  
  {
    discr: "Compressed folder containing project source code and assets.",
    fileSize: "25mb",
    close: true,
    tag: { isOpen: false, tagTitle: "Open Folder", tagcolor: "red" },
  },
  
  {
    discr: "Compressed folder containing project source code and assets.",
    fileSize: "25mb",
    close: true,
    tag: { isOpen: false, tagTitle: "Open Folder", tagcolor: "red" },
  },
  
  {
    discr: "Compressed folder containing project source code and assets.",
    fileSize: "25mb",
    close: true,
    tag: { isOpen: false, tagTitle: "Open Folder", tagcolor: "red" },
  },
  {
    discr: "MP3 audio lecture series on Web Development fundamentals.",
    fileSize: "55mb",
    close: false,
    tag: { isOpen: true, tagTitle: "Play Audio", tagcolor: "teal" },
  },
  {
    discr: "Presentation slides covering AI trends in 2025.",
    fileSize: "3.1mb",
    close: true,
    tag: { isOpen: false, tagTitle: "View Slides", tagcolor: "yellow" },
  },
]


  return (
   <div ref={refs} className="w-full h-screen absolute left-0 top-0 flex flex-wrap justify-center items-center gap-10 z-[3] p-5">
  {data.map((item, idx) => (
    <Cards key={idx} data={item} refrence={refs} />
  ))}
</div>

  );
};

export default Forground;

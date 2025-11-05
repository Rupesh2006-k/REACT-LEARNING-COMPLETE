/** @format */

import React from "react";

const Background = () => {
  return (
    <>
      <div className="w-full h-screen fixed  z-[2]">
        <div className="py-10 text-xl text-zinc-200 w-full flex justify-center  absolute top-[5%] ">
          Document
        </div>
        <h1 className="text-[12vw] font-semibold absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] text-zinc-500">
          Docs.
        </h1>
      </div>
    </>
  );
};

export default Background;

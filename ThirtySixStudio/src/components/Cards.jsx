/** @format */

import { FaRegFileAlt } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { IoCloseSharp } from "react-icons/io5";
import { motion } from "framer-motion";

import React from "react";

const Cards = ({ data, refrence }) => {
  const { discr, fileSize, close, tag } = data; // ✅ fixed

  return (
    <motion.div
      drag
      dragConstraints={refrence}
      className="w-60 h-72 relative overflow-hidden bg-zinc-200 p-4 rounded-[20px] shadow-md"
    >
      <FaRegFileAlt className="text-2xl text-zinc-600" />

      <p className="mt-4 text-sm leading-[1.4] text-zinc-800">{discr}</p>

      <div className="footer w-full absolute bottom-0 left-0">
        <div className="flex items-center px-5 py-2 justify-between mb-1">
          <h5 className="text-zinc-700 font-medium">{fileSize}</h5>
          <span className="flex justify-center rounded-full items-center w-7 h-7 bg-zinc-400">
            {close ? <IoCloseSharp /> : <MdOutlineFileDownload color="#FFF" />}
          </span>
        </div>

        {/* Tag Section */}
        {tag.isOpen && (
          <div
            className={`tag py-3 flex items-center justify-center text-white rounded-b-[20px]`}
            style={{ backgroundColor: tag.tagcolor }}
          >
            <h3 className="text-sm font-semibold">{tag.tagTitle}</h3>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Cards;

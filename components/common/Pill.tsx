import React from "react";

interface PillProp {
  filter: string;
  isActive?: boolean; 
  onClick?: () => void; 
  clx?: string
}

const Pill = ({ filter, isActive = false, onClick, clx }: PillProp) => {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-2 cursor-pointer border font-medium transition 
        ${
          isActive
            ? "bg-green-500 text-white border-green-500"
            : "bg-white text-black border-zinc-400 hover:border-green-500 hover:text-green-500"
        } ${clx}`}
    >
      {filter}
    </button>
  );
};

export default Pill;

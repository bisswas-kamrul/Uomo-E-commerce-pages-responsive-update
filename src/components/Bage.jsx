import React from "react";

const Bage = ({className,text}) => {
  return (
    <>
      <div className={`h-[40px] w-[60px]  bg-black text-center pt-2 text-white rounded-[10px] ${className}`}>{text}</div>
    </>
  );
};

export default Bage;

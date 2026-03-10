import React from "react";
import vector1 from "../../assets/vector1.png";

const Progress = ({ countPS, countS }) => {
  return (
    <div className="flex flex-col sm:flex-row my-7 gap-7 max-w-[1250px] mx-auto px-4">
      
      <div
        className="relative h-[250px] w-full flex justify-center items-center gap-3 flex-col rounded-lg text-white overflow-hidden"
        style={{ background: "linear-gradient(to bottom right, #632EE3, #9F62F2)" }}
      >
        <img src={vector1} className="absolute right-0 top-0 h-full opacity-40 scale-x-[-1]" />
        <img src={vector1} className="absolute left-0 top-0 h-full opacity-40" />
        <h2 className="text-xl font-semibold z-10">In Progress</h2>
        <h1 className="text-6xl font-bold z-10">{countPS}</h1>
      </div>

      {/* Solved */}
      <div
        className="relative h-[250px] w-full flex justify-center items-center gap-3 flex-col rounded-lg text-white overflow-hidden"
        style={{ background: "linear-gradient(to bottom right, #54CF68, #00827A)" }}
      >
        <img src={vector1} className="absolute right-0 top-0 h-full opacity-40 scale-x-[-1]" />
        <img src={vector1} className="absolute left-0 top-0 h-full opacity-40" />
        <h2 className="text-xl font-semibold z-10">Solved</h2>
        <h1 className="text-6xl font-bold z-10">{countS}</h1>
      </div>

    </div>
  );
};

export default Progress;
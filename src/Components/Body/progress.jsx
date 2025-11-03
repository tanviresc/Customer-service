import React from "react";
import vector1 from "../../assets/vector1.png";
const Progress = () => {
  return (
    <div className="flex my-7 gap-7 max-w-[1450px] mx-auto">
      <div
        className="h-[250px] w-[708px] flex justify-center items-center border-2 border-amber-100 gap-3 flex-col rounded-lg"
        style={{
          backgroundImage: `url(${vector1})`,
          backgroundRepeat: "no-repeat",
        }}
      >
        <h2 className="text-xl font-semibold">In Progress</h2>{" "}
        <h1 className="text-6xl font-bold">0</h1>
      </div>

      <div
        className="h-[250px] w-[708px] flex justify-center items-center border-2 border-amber-100 gap-3 flex-col rounded-lg"
        style={{
          backgroundImage: `url(${vector1})`,
          backgroundRepeat: "no-repeat",
        }}
      >
        <h2 className="text-xl font-semibold">Solved</h2>{" "}
        <h1 className="text-6xl font-bold">0</h1>
      </div>
    </div>
  );
};

export default Progress;

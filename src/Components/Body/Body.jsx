import React, { use, useState } from "react";
import Problem from "./problem";

const Body = ({ resProblems, handleS, handlePS, handlePSM }) => {
  const loadedProblems = use(resProblems);
  const [problems, setProblems] = useState(loadedProblems);
  const [probs, setProbs] = useState([]);
  const [resolved, setResolved] = useState([]);

  const handleProbs = (problem) => {
    if (!probs.find((p) => p.id === problem.id)) {
      setProbs([...probs, problem]);
      handlePS();
    } else {
      alert("already pushed");
    }
  };

  const handleCompletes = (prob) => {
    setProbs((prev) => prev.filter((p) => p.id !== prob.id));
    setProblems((prev) => prev.filter((p) => p.id !== prob.id));
    setResolved((prev) => [...prev, prob]);
    handleS();
    handlePSM();
  };

  return (
    <div className="max-w-[1250px] mx-auto my-3 px-4">
      
      <div className="flex flex-col lg:grid lg:grid-cols-4 gap-4">
        
        <div className="lg:col-span-3">
          <h1 className="ml-2 text-2xl font-bold mb-3">Customer Tickets</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {problems.map((problem) => (
              <Problem
                problem={problem}
                key={problem.id}
                handleProbs={handleProbs}
              />
            ))}
          </div>
        </div>

        <div className="lg:col-span-1 flex flex-col gap-4">
          
          <div className="px-5 rounded-lg">
            <h1 className="text-2xl font-bold mb-4">Problem Status</h1>
            {probs.length > 0 ? (
              probs.map((prob) => (
                <div
                  key={prob.id}
                  className="border border-gray-400 rounded-lg p-4 mb-3 shadow-sm hover:shadow-md transition-all flex flex-col justify-center items-center"
                >
                  <h1 className="font-semibold m-5 mt-0">{prob.title}</h1>
                  <button
                    onClick={() => handleCompletes(prob)}
                    className="btn bg-green-500 hover:bg-green-600 text-white rounded-lg px-4 py-1 w-full"
                  >
                    Complete
                  </button>
                </div>
              ))
            ) : (
              <p className="text-gray-500 italic">No problems</p>
            )}
          </div>

          <div className="p-5 rounded-lg">
            <h1 className="text-2xl font-bold mb-4">Resolved Tasks</h1>
            {resolved.length > 0 ? (
              resolved.map((re) => (
                <div
                  key={re.id}
                  className="border border-gray-400 rounded-lg p-4 mb-3 shadow-sm hover:shadow-md transition-all"
                >
                  {re.title}
                </div>
              ))
            ) : (
              <p className="text-gray-500 italic">Resolved Tasks</p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Body;
import React, { use, useState } from "react";  
import Problem from "./problem";

const Body = ({ resProblems }) => {
  const loadedProblems = use(resProblems);
  const [problems, setProblems] = useState(loadedProblems); 

  const [probs, setProbs] = useState([]);
  const [resolved, setResolved] = useState([]);
  const handleProbs = (problem) => {
    if (!probs.find((p) => p.id === problem.id)) { 
      setProbs([...probs, problem]); 
    }
  };
  const handleCompletes = (prob) => {
    setProbs((prev) => prev.filter((p) => p.id !== prob.id)); 
    setProblems((prev) => prev.filter((p) => p.id !== prob.id)); 
    setResolved((prev) => [...prev, prob]); 
  };

  return (
    <div className="max-w-[1450px] grid grid-cols-4 mx-auto my-3">
      <div className="col-span-3">
        <h1 className="ml-2 text-2xl font-bold">Customer Tickets</h1>

        <div className="grid grid-cols-2 col-span-3">
          {problems.map((problem) => (
            <Problem
              problem={problem}
              key={problem.id}
              handleProbs={handleProbs}
            ></Problem>
          ))}
        </div>
      </div>

      <div className="col-span-1">
        <div className="border-red-100 border-1 p-5 rounded-lg">
          <h1 className="text-2xl font-bold mb-5">Problem Status</h1>
          <div>
            <div>
              {probs.length > 0 ? (
                probs.map((prob) => (
                  <div
                    key={prob.id}
                    className="border border-gray-400 rounded-lg p-4 mb-3 shadow-sm hover:shadow-md transition-all"
                  >
                    <h1 className="font-semibold m-5">{prob.title}</h1>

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
          </div>
        </div>

        
        {resolved.length > 0 && ( 
          <div className="my-5 border-1 border-amber-300 rounded-lg p-5">
            <h1 className="text-2xl font-bold mb-5">Resolved Tasks</h1>
            {resolved.map((re) => (
              <div
                key={re.id}
                className="border border-gray-400 rounded-lg p-4 mb-3 shadow-sm hover:shadow-md transition-all"
              >
                {re.title}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Body;

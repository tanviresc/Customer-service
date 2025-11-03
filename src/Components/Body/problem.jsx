import React from 'react';

const Problem = ({problem, handleProbs}) => {
  return (
    <div className='flex items-center m-2'>
      <div className='border-1 h-[130px] w-[520px] p-3 rounded-lg flex-col items-center cursor-pointer' onClick={()=>handleProbs(problem)}>
        <div className='flex justify-between items-center'>
          <h1 className='text-xl font-bold'>{problem.title}</h1>
          <div className='bg-green'>
            <p className={`${problem.status === 'Open' ? 'bg-[#B9F8CF] text-[#0B5E06] px-2 py-0.5 rounded-lg font-medium' : problem.status === 'In-Progress'? 'font-medium bg-[#FEBB0C] text-[#9C7700] px-2 py-0.5 rounded-lg':problem.status ==='Closed' ? 'bg-red-300 text-red-800 font-medium rounded-lg px-2 py-1' : 'bg-gray-200 text-gray-700 px-2 py-0.5 rounded-lg'}`}>{problem.status}</p>
          </div>
        </div>
        <div className='mt-3 mb-3'>
            <p>{problem.description}</p>
          </div>
          <div className='flex justify-between'>
            <div className='flex gap-2'>
              <p>id: {problem.id}</p>
              <p className={`${problem.priority === 'High' ? 'text-green-700' : problem.priority == 'Low' ? 'text-red-600' : problem.priority ==  'Medium' ? 'text-yellow-600': problem.priority == 'Critical'? 'text-cyan-500' : 'text-fuchsia-400'}`}>{problem.priority}</p>
            </div>
            <div className='flex gap-2'><p>{problem.customer}</p>
            <div><span></span> <span>{problem.createdAt}</span></div>
            </div>
          </div>
      </div>
    </div>
  );
};

export default Problem;
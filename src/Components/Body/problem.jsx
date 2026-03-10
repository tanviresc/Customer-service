import React from 'react';

const Problem = ({problem, handleProbs}) => {
  // return (
  //   <div className='flex items-center m-6'>
  //     <div className='border-1 w-full p-3 rounded-lg flex-col items-center cursor-pointer' onClick={()=>handleProbs(problem)}>
  //       <div className='flex justify-between items-center'>
  //         <h1 className='text-xl font-bold'>{problem.title}</h1>
  //         <p className={`${problem.status === 'Open' ? 'bg-[#B9F8CF] text-[#0B5E06] px-2 py-0.5 rounded-lg font-medium shrink-0 break-words' : problem.status === 'In-Progress'? 'shrink-0 font-medium bg-[#FEBB0C] text-[#9C7700] px-2 py-0.5 rounded-lg break-words':problem.status ==='Closed' ? 'shrink-0 bg-red-300 text-red-800 font-medium rounded-lg px-2 py-1' : 'shrink-0 bg-gray-200 text-gray-700 px-2 py-0.5 rounded-lg'}`}>{problem.status}</p>
  //       </div>
  //       <div className='mt-3 mb-3'>
  //           <p>{problem.description}</p>
  //         </div>
  //         <div className='flex justify-between'>
  //           <div className='flex gap-2'>
  //             <p>id: {problem.id}</p>
  //             <p className={`${problem.priority === 'High' ? 'text-green-700' : problem.priority == 'Low' ? 'text-red-600' : problem.priority ==  'Medium' ? 'text-yellow-600': problem.priority == 'Critical'? 'text-cyan-500' : 'text-fuchsia-400'}`}>{problem.priority}</p>
  //           </div>
  //           <div className='flex gap-2'><p>{problem.customer}</p>
  //           <div><span></span> <span>{problem.createdAt}</span></div>
  //           </div>
  //         </div>
  //     </div>
  //   </div>
  // );

  const statusStyles = {
    Open: 'bg-[#B9F8CF] text-[#0B5E06] px-2 py-0.5 rounded-lg font-medium',
    'In-Progress': 'bg-[#FEBB0C] text-[#9C7700] px-2 py-0.5 rounded-lg font-medium',
    Closed: 'bg-red-300 text-red-800 font-medium rounded-lg px-2 py-1',
  };

  const priorityStyles = {
    High: 'text-green-700',
    Low: 'text-red-600',
    Medium: 'text-yellow-600',
    Critical: 'text-cyan-500',
  };

  return (
    <div className='m-3'>
      <div
        className='border border-gray-300 w-full p-3 rounded-lg flex flex-col cursor-pointer hover:shadow-md transition-all'
        onClick={() => handleProbs(problem)}
      >

        <div className='flex justify-between items-start gap-2'>
          <h1 className='text-xl font-bold min-w-0 break-words'>{problem.title}</h1>
          <p className={`shrink-0 ${statusStyles[problem.status]}`}>
            {problem.status}
          </p>
        </div>

        <div className='mt-3 mb-3'>
          <p className='text-sm text-gray-500 break-words'>{problem.description}</p>
        </div>

        <div className='flex justify-between items-center'>
          <div className='flex gap-2 text-sm'>
            <p>id: {problem.id}</p>
            <p className={priorityStyles[problem.priority]}>
              {problem.priority}
            </p>
          </div>
          <div className='flex gap-2 text-sm text-gray-500'>
            <p>{problem.customer}</p>
            <span>{problem.createdAt}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Problem;
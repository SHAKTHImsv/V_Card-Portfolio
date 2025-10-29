import React from 'react';

function Progress(props) {
  return (
    <div className='flex items-center justify-center'>
    <div className="w-80 h-20">
      <div className="flex justify-between mb-1">
        <span className="text-base font-medium text-white">{props.title}</span>
        <span className="text-sm font-medium text-white">{props.percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
        <div
          className="bg-blue-600 h-2.5 rounded-full"
          style={{ width: `${parseInt(props.percentage)}%` }}
        ></div>
      </div>
    </div>
    </div>
  );
}

export default Progress;

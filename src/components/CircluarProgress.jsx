import React from 'react';

function CircularProgress(props) {
  return (
    <div className="flex justify-evenly sm:justify-center sm:gap-10 mt-1 sm:mt-12">
      {/* Progress Item 1 */}
      <div className="flex flex-col items-center">
        <div className="relative w-30 sm:w-40 h-30 sm:h-40">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
            {/* Background Circle */}
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              className="stroke-current text-gray-200"
              strokeWidth="2"
            />
            {/* Progress Circle */}
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              className="stroke-current text-blue-600"
              strokeWidth="2"
              strokeDasharray="100"
              strokeDashoffset={parseInt(props.off1)}
              strokeLinecap="round"
            />
          </svg>

          {/* Percentage Text */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <span className="text-center text-2xl font-bold text-white">{props.per1}%</span>
          </div>
        </div>

        {/* Bottom Label */}
        <div className="mt-2 text-white text-lg font-medium">
          {props.title1}
        </div>
      </div>

      {/* Progress Item 2 */}
      <div className="flex flex-col items-center">
        <div className="relative w-30 sm:w-40 h-30 sm:h-40">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
            {/* Background Circle */}
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              className="stroke-current text-gray-200"
              strokeWidth="2"
            />
            {/* Progress Circle */}
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              className="stroke-current text-blue-600"
              strokeWidth="2"
              strokeDasharray="100"
              strokeDashoffset={parseInt(props.off2)}
              strokeLinecap="round"
            />
          </svg>

          {/* Percentage Text */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <span className="text-center text-2xl font-bold text-white">{props.per2}%</span>
          </div>
        </div>

        {/* Bottom Label */}
        <div className="mt-2 text-white text-lg font-medium">
          {props.title2}
        </div>
      </div>
    </div>
  );
}

export default CircularProgress;

import React, { useState, useEffect } from "react";
import Elementer from "./Elementer";
import me from '../assets/me.jpg'
function ProfileCard() {
  const roles = ["Web Developer", "App Developer", "UI/UX Designer", "Gen AI Engineer"];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  // Change role every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 3000); // 3000ms = 3 seconds

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-auto">
      {/* Profile Picture */}
      <div className="w-40 h-40 bg-gray-600 rounded-3xl mt-5 overflow-hidden">
        <img src={me} alt="Profile" className="object-cover" />
      </div>

      {/* Name and Role Button */}
      <div className="text-white flex flex-col items-center sm:items-center font-sans mt-3">
        <h1 className="text-3xl mt-3">Shakthivishwa. M</h1>
        <button className="bg-gray-800 text-white mt-5 p-2 rounded-2xl">
          {roles[currentRoleIndex]}
        </button>

        {/* Arrow Button only on small devices */}
        <button
          className="block sm:hidden mt-3 text-gray-300 text-2xl"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </button>

        {/* Collapsible Content */}
        <div
          className={`mt-4 w-full flex flex-col gap-3 transition-all duration-300 overflow-hidden
          ${isExpanded ? "max-h-[2000px]" : "max-h-0"} sm:max-h-none`}
        >
          <Elementer />
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;

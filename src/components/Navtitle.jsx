import React from 'react';
import { useLocation } from 'react-router-dom';

function Navtitle() {
  const location = useLocation();
  
  // Get the path after the last "/" and capitalize the first letter
  const path = location.pathname.slice(1) || 'About'; // default to "Home" if path is empty
  const title = path.charAt(0).toUpperCase() + path.slice(1);

  return (
    <div className='text-4xl text-white ml-5 mt-12 font-bold'>
      <h1>{title}</h1>
      <hr className="border-t-8 rounded-3xl border-orange-600 my-4" />
    </div>
  );
}

export default Navtitle;

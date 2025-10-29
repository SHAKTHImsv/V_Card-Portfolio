import React from 'react';

function ProfileCardElements({ title, element, icon, url }) {
  const content = (
    <div className='flex items-center  gap-4 cursor-pointer hover:bg-gray-800 p-2 rounded-2xl'>
      <div className='bg-black w-10 p-2 h-10 rounded-3xl flex items-center justify-center'>
        {icon}
      </div>
      <div className='flex flex-col justify-center'>
        <h1 className='text-white'>{title}</h1>
        <h5 className='text-gray-300'>{element}</h5>
      </div>
    </div>
  );

  // If url is provided, wrap in <a> so it redirects
  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return content;
}

export default ProfileCardElements;

import React from 'react'
import {Link} from 'react-router-dom'
function Navbar() {
  return (
    <div className='sm:p-6 p-2 flex flex-col sm:flex-row items-center text-sm sm:text-lg lg:w-140 lg:h-22 sm:w-full sm:rounded-r-3xl justify-between text-lg rounded-l-3xl text-white border-2 border-theme bg-nav'>
        <Link to="/" className='mt-1'>About</Link>
        <Link to="/skills" className='mt-1'>Skills</Link>
        <Link to="/projects" className='mt-1'>Projects</Link>
        <Link to="/achievements" className='mt-1'>Achievements</Link>
        <Link to="/contact" className='mt-1'>Contact</Link>
    </div>
  )
}

export default Navbar
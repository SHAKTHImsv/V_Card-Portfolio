import React from 'react'
import AI1 from '../assets/AI1.jpg'
import AI2 from '../assets/AI2.jpg'
import AI3 from '../assets/AI3.jpg'
import mini from '../assets/Mini_ecommerce.jpg'
import todo from '../assets/mern_todo.jpg'
import rural from '../assets/rural_connect.jpg'
import car from '../assets/car_retailer.jpg'
import ProjectCard from '../components/ProjectCard'
function Project() {
  return (
     <>

    <div className='flex items-center flex-col justify-center p-2 sm:p-4'>
      <h1 className='text-xl mt-2 mb-2 text-white'>Passionate about building innovative projects that combine Web, Mobile, and Generative AI technologies to create intelligent, seamless user experiences.</h1>
    <div className='grid sm:grid-cols-3 grid-cols-1 gap-4 mt-4'>
        <ProjectCard image={mini} name="Mini E-commerce Platform" url="https://github.com/SHAKTHImsv/MERN-Ecommerce"/>
        <ProjectCard image={todo} name="Mern ToDo" url="https://github.com/SHAKTHImsv/MERN_todo" />
        <ProjectCard image={rural} name="Rural Connect" url="https://shakthimsv.github.io/rural_connect/" />
        <ProjectCard image={car} name="Car Retailer" url="https://shakthimsv.github.io/Car-rettailer/"/>
        <ProjectCard image={AI2} name="AI Powered Sheet Analyzer" url="https://github.com/SHAKTHImsv" />
        <ProjectCard image={AI3} name="Talk to DB" url="https://github.com/SHAKTHImsv"/>
        
    </div>
    <a href="https://github.com/SHAKTHImsv" target="_blank" rel="noopener noreferrer">
  <button className='bg-orange-600 mt-6 text-white p-2 rounded-xl'>
    Explore More on My Github
  </button>
</a>

    </div>
    </>
  )
}

export default Project
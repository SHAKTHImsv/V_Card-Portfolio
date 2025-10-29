import React from 'react'

function AboutCards(props) {
  return (
    <>
      <div className='flex flex-col sm:flex-row items-center mt-8 gap-2 sm:gap-4 text-white bg-nav border rounded-3xl p-6 sm:p-4 '>
                <div className='bg-black p-4 rounded-4xl flex items-center justify-center'>
                    {props.icon}
                </div>
                <div className='flex flex-col'>
                    <h1 className='sm:text-lg text-md font-bold'>{props.title}</h1>
                    <h5>{props.element}</h5>
                </div>
            </div>

    </>
  )
}

export default AboutCards
import React from 'react'

function ACard(props) {
  return (
    <div>
        <div className='flex bg-black flex-col bg-black-500 items-center p-4 justify-center border-0 rounded-xl'>
                    <img src={props.image}  className='rounded-xl h-50 w-100'/>
                    <h3 className='text-white font-bold mt-2'>{props.name}</h3>
                    <h4 className='text-lg text-white'>{props.content}</h4>
        </div>
    </div>
  )
}

export default ACard
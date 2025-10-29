import React from 'react'

function Contact() {
  return (
    <div className='grid sm:grid-cols-2 grid-cols-1 gap-4'>
        <div className='flex items-center justify-center pl-0 sm:pl-4'>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15631.434865319517!2d78.1101085078125!3d11.633415999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babefe5cab454bf%3A0x63c63fae198796f1!2sSalem%20-%20Kondalampatti%20Bypass%20(E)!5e0!3m2!1sen!2sin!4v1761671984864!5m2!1sen!2sin" width="600" height="450"  allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
        <div className='flex items-center justify-center'>
            <form className='bg-black flex flex-col w-100 border-1 text-white border-white rounded-xl p-4'>
                <label className='mt-2 mb-2 text-lg'>Name :</label>
                <input type='text' required placeholder='Enter your name...' className='p-2 text-black  bg-white text-xl rounded-xl border-1 border-red-600' />
                <label className='mt-2 mb-2 text-lg'>Email :</label>
                <input type='email' required placeholder='Enter your email...' className='p-2 text-black bg-white text-xl rounded-xl border-1 border-red-600' />
                <label className='mt-2 mb-2 text-lg'>Message :</label>
                <textarea rows={5} type='text' required placeholder='Enter your Message...' className='p-2 text-black bg-white text-xl rounded-xl border-1 border-red-600' />
                <button className='bg-orange-600 border-0 rounded-xl p-2 mt-4 text-white'>Contact Me</button>
            </form>
        </div>
    </div>
  )
}

export default Contact
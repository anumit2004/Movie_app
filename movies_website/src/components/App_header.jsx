import React from 'react'
import Sidebar from './Sidebar'

const App_header = ({handle_signup, userName,avatar}) => {
  return (
    <div className=' flex items-center justify-between mb-4'>
        {/* header naming part */}
        <div className='font-bold text-2xl text-white flex items-center justify-between gap-5'>
          <span >
            <Sidebar />
          </span>
          <span className='flex items-center justify-center'>
            <img src='./milena.png' alt='logo' className='w-12 h-12 inline-block mr-2'/>
            <span className='text-gradient text-4xl'>Milena</span>
          </span>
          
        
        </div>
        {/* signup and log in part */}
        <div className='flex items-center -mr-10'>
          {userName && avatar ?(

          <div className='flex justify-center items-center '>
            <img src={avatar} alt='user-avatar' className='w-10 h-10 rounded-full inline-block mr-1' />

            <span className='text-2xl text-white bg-neutral-primary-soft font-medium leading-5 rounded-base px-3 py-2 me-2'>Welcome ,
            <span className='text-gradient font-bold'>  {userName.split(' ')[0]}</span> </span>

          </div>
            
        ) :
        (
            <div >
            <button className='text-xl text-white bg-neutral-primary-soft font-medium leading-5 rounded-base px-3 py-2 me-2 cursor-pointer' onClick={handle_signup}>Sign Up</button>
            <button className='text-xl  text-white bg-neutral-primary-soft font-medium leading-5 rounded-base px-3 py-2 focus:outline-none cursor pointer'>Log In</button>
            </div>
        )}
        </div>
        
        
    </div>
  )
}

export default App_header

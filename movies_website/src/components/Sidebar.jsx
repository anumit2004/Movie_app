import React from 'react'
import more from '/more.png'
import home from '/home.png'
import tv_show from '/tv-show.png'
import webseries from '/window.png'
import upcoming from '/upcoming.png'
import user from '/user.png'
import settings from '/settings.png'

const Sidebar = () => {
    const [isOpen, setIsOpen] = React.useState(false);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };
  return (
    <div>
      <div className='bg-neutral-primary-soft text-white  rounded-base  flex items-center justify-between cursor-pointer -ml-5 '>
        <img src={more} alt='more' className='w-8 h-8 inline-block mr-4 opacity-50 hover:opacity-80' onClick={toggleSidebar}/>
      </div>
      {isOpen && (
        <div className='absolute top-20 left-0 bg-neutral-primary-soft text-white rounded-base  shadow-lg z-50'>
            <ul className='space-y-3 py-2 '>
                <li className='hover:bg-neutral-primary-soft/50 rounded-base py-2 cursor-pointer'>
                <span className='flex items-center gap-2'>
                    <img src={home} alt='home' className='w-6 h-6 inline-block ' />
                    Home
                </span>
                </li>
                <li className='hover:bg-neutral-primary-soft/50 rounded-base  py-2 cursor-pointer'>
                <span className='flex items-center gap-2'>
                    <img src={tv_show} alt='tv_show' className='w-7 h-7 -ml-1  inline-block ' />
                    Tv Shows
                </span>
                </li>
                <li className='hover:bg-neutral-primary-soft/50 rounded-base  py-2 cursor-pointer'>
                <span className='flex items-center gap-2'>
                    <img src={webseries} alt='webseries' className='w-6 h-6  inline-block ' />    
                    Web Series
                </span>
                </li>
                <li className='hover:bg-neutral-primary-soft/50 rounded-base py-2 cursor-pointer'>
                <span className='flex items-center gap-2'>
                    <img src={upcoming} alt='upcoming' className='w-7 h-7 -ml-1  inline-block ' />    
                    Upcoming
                    </span>
                </li>
                <li className='hover:bg-neutral-primary-soft/50 rounded-base py-2 cursor-pointer'>
                <span className='flex items-center gap-2'>
                    <img src={user} alt='profile' className='w-6 h-6  inline-block ' />
                    Profile
                </span>
                </li>
                <li className='hover:bg-neutral-primary-soft/50 rounded-base py-2 cursor-pointer'>
                <span className='flex items-center gap-2'> 
                    <img src={settings} alt='settings' className='w-6 h-6  inline-block ' />
                    Settings
                </span>
                </li>
                <li className='hover:bg-neutral-primary-soft/50 rounded-base py-2 cursor-pointer text-red-500'>Logout</li>
            </ul>
        </div>
      )}
    </div>
  )
}

export default Sidebar

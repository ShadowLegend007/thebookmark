import React from 'react'
import { useNavigate } from 'react-router-dom'

const Logo = () => {
  const navigate = useNavigate();
  return (
    <div className='playwrite absolute top-0 z-100 w-fit lg:text-2xl cursor-pointer'>
      <p className='w-fit bg-white py-2 pr-4 rounded-4xl text-nowrap' onClick={() => navigate('/')}>The Bookmark</p>
    </div>
  )
}

export default Logo
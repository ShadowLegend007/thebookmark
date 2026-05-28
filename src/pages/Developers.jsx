import React from 'react'
import DeveloperBook from '../context/DeveloperBook'

const Developers = () => {
  return (
    <div className='h-full w-full flex flex-col pt-20 pr-4 lg:pr-17 pl-5 pb-8 overflow-hidden relative z-10 animate-fade-in-up gap-4'>
      <h2 className='text-4xl cabin w-fit shrink-0'>Developers</h2>
      <div className='flex flex-1 w-full justify-center items-start sm:items-center overflow-hidden'>
        <DeveloperBook data={"d"} />
      </div>
    </div>
  )
}

export default Developers
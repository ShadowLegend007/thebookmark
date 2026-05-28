import React from 'react'
import HelpBook from '../context/HelpBook'

const Help = () => {
  return (
    <div className='h-full w-full flex flex-col pt-20 pr-4 lg:pr-17 pl-5 pb-8 overflow-hidden relative z-10 animate-fade-in-up gap-4'>
      <h2 className='text-4xl cabin w-fit shrink-0' onClick={() => window.location.reload()}>Help</h2>
      <div className='flex flex-1 w-full justify-center items-start sm:items-center overflow-hidden'>
        <HelpBook data={"d"} />
      </div>
    </div>
  )
}

export default Help
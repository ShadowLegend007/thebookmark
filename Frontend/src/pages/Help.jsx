import React from 'react'
import HelpBook from '../context/HelpBook'
import '../css/book.css'

const Help = () => {
  return (
    <div className='h-full w-full flex flex-col pt-28 sm:pt-14 pr-2 sm:pr-4 lg:pr-12 pl-2 sm:pl-5 pb-2 sm:pb-4 overflow-hidden relative z-10 animate-fade-in-up gap-1 sm:gap-3 min-h-0'>
      <h2 className='text-xl sm:text-4xl cabin w-fit shrink-0' onClick={() => window.location.reload()}>Help</h2>
      <div className='flex flex-1 min-h-0 w-full justify-center items-center' style={{overflow: 'visible'}}>
        <HelpBook data={"d"} />
      </div>
    </div>
  )
}

export default Help
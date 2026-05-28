import React from 'react'
import UserAccount from '../components/UserAccount'
import UploadedBook from '../components/UploadedBook'

const Account = () => {
  return (
    <div className='h-full w-full overflow-y-auto overflow-x-hidden relative z-10 animate-fade-in-up scrollbar-hide'>
      <div className='flex flex-col gap-4 sm:gap-8 pt-24 pr-4 lg:pr-17 pl-5 pb-8 min-h-full'>
      <h2 className='text-4xl cabin shrink-0 w-fit'>Account</h2>
      <div className="flex flex-col w-full relative gap-4 sm:gap-8 flex-1 pb-4">
        <div className="shrink-0">
          <UserAccount />
        </div>
        <div className="flex-1">
          <UploadedBook/>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Account
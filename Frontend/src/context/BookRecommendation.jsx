import React from 'react'
import BookLooks from '../components/BookLooks'
import { books } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import '../css/book.css'  

const BookRecommendation = () => {
  const navigate = useNavigate()
  return (
    <div className='flex flex-col w-full'>
      <div className='w-full flex justify-between items-center mb-4'>
        <p className='gluten text-base sm:text-2xl'>Book Recommendation</p>
        <button className='nunito cursor-pointer hover:underline text-[#FF7556] font-bold text-xs sm:text-base' onClick={() => { navigate('/library/?type=Name&term=&filter=Book') }}>View All</button>
      </div>
      <div className='book-carousel example'>
        {books.slice(0,4).map((book) => (
          <BookLooks key={`demo-${book.id}`} data={book} />
        ))}
      </div>
    </div>
  )
}

export default BookRecommendation
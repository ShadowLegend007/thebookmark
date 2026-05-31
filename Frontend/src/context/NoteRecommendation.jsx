import React from "react";
import { notes } from "../assets/assets";
import NotesLooks from "../components/NotesLooks";
import { useNavigate } from "react-router-dom";
import '../css/book.css'

const NoteRecommendation = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col w-full">
      <div className='w-full flex justify-between items-center mb-4'>
        <p className='gluten text-base sm:text-2xl'>Note Recommendation</p>
        <button className='nunito cursor-pointer hover:underline text-[#FF7556] font-bold text-xs sm:text-base' onClick={() => { navigate('/library/?type=Name&term=&filter=Note') }}>View All</button>
      </div>
      <div className="book-carousel example">
        {notes.slice(0,4).map((note) => (
            <NotesLooks key={`demo-${note.id}`} data={note} />
          ))}
      </div>
    </div>
  );
};

export default NoteRecommendation;

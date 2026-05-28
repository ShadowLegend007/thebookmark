import React from "react";
import { notes } from "../assets/assets";
import NotesLooks from "../components/NotesLooks";
import { useNavigate } from "react-router-dom";
import '../css/book.css'

const NoteRecommendation = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col w-full">
      <div className="w-full flex justify-between items-center mb-4">
        <p className="gluten text-2xl">Note Recommendation</p>
        <button
          className="nunito cursor-pointer hover:underline text-[#FF7556] font-bold"
          onClick={() => navigate('/library/?type=Name&term=&filter=Note')}
        >
          View All
        </button>
      </div>
      <div className="flex gap-3 w-full overflow-x-auto example pb-4 scrollbar-hide">
        {notes.slice(0,4).map((note) => (
            <NotesLooks key={`demo-${note.id}`} data={note} />
          ))}
      </div>
    </div>
  );
};

export default NoteRecommendation;

import React from "react";
import { books, notes } from "../assets/assets";
import NotesLooks from "../components/NotesLooks";
import BookLooks from "../components/BookLooks";
import '../css/book.css'

import { useNavigate } from "react-router-dom";

const RecentUploaded = () => {
  const navigate = useNavigate();

  const allMaterials = [
    ...books.map((item) => ({ ...item, dataFrom: "book" })),
    ...notes.map((item) => ({ ...item, dataFrom: "note" })),
  ].sort((a, b) => {
    // Convert 'DD-MM-YYYY HH:MM:SS' to Date object for comparison
    const parseDate = (dateStr) => {
      const [datePart, timePart] = dateStr.split(" ");
      const [day, month, year] = datePart.split("-");
      return new Date(`${year}-${month}-${day}T${timePart}`);
    };
    return parseDate(b.uploadOn) - parseDate(a.uploadOn); // Descending (Newest first)
  });
  return (
    <div className="flex flex-col w-full">
      <div className="w-full flex justify-between items-center mb-4">
        <p className="gluten text-2xl">Recent Uploaded</p>
        <button
          onClick={() => navigate('/library')}
          className="nunito cursor-pointer hover:underline text-[#FF7556] font-bold"
        >
          View All
        </button>
      </div>
      <div className="flex gap-3 w-full overflow-x-auto example pb-4 scrollbar-hide">
        {allMaterials.slice(0, 4).map((documentData, index) => (
          documentData.dataFrom === "note" ? (
            <NotesLooks key={`note-${documentData.id}-${index}`} data={documentData} />
          ) : (
            <BookLooks key={`book-${documentData.id}-${index}`} data={documentData} />
          )
        ))}
      </div>
    </div>
  );
};

export default RecentUploaded;

import React from "react";

const LetterThumbnail = ({ letter }) => {
  return (
    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gray-100 text-lg font-semibold text-gray-700 shadow-md">
      {letter.toUpperCase()}
    </div>
  );
};

export default LetterThumbnail;

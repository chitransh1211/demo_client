import React from "react";
import clsx from "clsx";

const Currency = ({ className = "" }) => {
  return (
    <div
      className={clsx(
        "flex items-center gap-2 px-3 py-1 rounded-lg transition",
        className
      )}
    >
      {/* Indian Flag */}
      <img
        src="https://flagcdn.com/w20/in.png"
        alt="India Flag"
        className="w-5 h-5 rounded-sm object-cover"
      />
      {/* Currency Text */}
      <span className="text-sm font-medium text-gray-700">INR</span>
    </div>
  );
};

export default Currency;

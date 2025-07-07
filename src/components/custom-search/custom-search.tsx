// // components/SearchBar.tsx
// import React from "react";
// import Image from "next/image";

// const SearchBar: React.FC = () => {
//   return (
//     <div className="flex items-center max-w-2xl mx-auto bg-[#292720] text-gray-300 border border-[#E1C258] rounded-xl px-4 py-3 mb-16">
//       <Image
//         src="/png/smart-match.png"
//         alt="Search Icon"
//         width={65}
//         height={65}
//         className="mr-3"
//       />
//       <input
//         type="text"
//         placeholder="Describe who your are looking for or your project."
//         className="bg-transparent w-full outline-none placeholder-white-400 text-sm"
//       />
//       <Image
//         src="/png/arrow-right.png"
//         alt="Arrow Icon"
//         width={24}
//         height={24}
//         className="ml-3"
//       />
//     </div>
//   );
// };

// export default SearchBar;

"use client";

import React from "react";
import Image from "next/image";

interface Props {
  searchTerm?: string;
  setSearchTerm?: (value: string) => void;
  onSearch?: () => void;
  className?: string; // Add this
}

const SearchBar: React.FC<Props> = ({
  searchTerm,
  setSearchTerm,
  onSearch,
  className,
}) => {
  return (
    <div
      className={`flex items-center bg-[#292720] text-gray-300 border border-[#E1C258] rounded-xl px-4 py-3 mb-16 ${className}`}
    >
      <Image
        src="/png/smart-match.png"
        alt="Search Icon"
        width={65}
        height={65}
        className="mr-3"
      />
      <input
        type="text"
        placeholder="Describe who you are looking for or your project."
        value={searchTerm}
        onChange={(e) => setSearchTerm?.(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch?.()}
        className="bg-transparent w-full outline-none placeholder-white-400 text-sm"
      />
      <button onClick={onSearch}>
        <Image
          src="/png/arrow-right.png"
          alt="Arrow Icon"
          width={24}
          height={24}
          className="ml-3"
        />
      </button>
    </div>
  );
};

export default SearchBar;

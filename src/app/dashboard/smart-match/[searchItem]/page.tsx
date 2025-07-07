"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import SearchBar from "@/components/custom-search/custom-search";

const dummyMatches = [
  { id: 1, name: "Jason Price", skill: "Dance (Hip-Hop)", match: 98 },
  { id: 2, name: "Jason Price", skill: "Dance (Hip-Hop)", match: 80 },
  { id: 3, name: "Jason Price", skill: "Dance (Hip-Hop)", match: 70 },
  { id: 4, name: "Jason Price", skill: "Dance (Hip-Hop)", match: 60 },
];

export default function SearchResultPage() {
  const params = useParams();
  const rawSearchItem = params?.searchItem;
  const searchItem = decodeURIComponent(
    Array.isArray(rawSearchItem) ? rawSearchItem[0] : rawSearchItem || ""
  );

  return (
    <div className="font-poppins min-h-screen text-white px-4 py-12 flex flex-col items-center gap-12">
      {/* SearchBar */}
      <div className="flex justify-center">
        <SearchBar className="w-[1044px] h-[76px] flex-shrink-0 !mb-0" />
      </div>

      {/* Title */}
      <h2 className="text-center font-poppins font-bold text-[64px] leading-[110.25%] text-white">
        Here are your{" "}
        <span
          style={{
            background:
              "linear-gradient(90deg, #70602C 0%, #D2BF91 50%, #70602C 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Best Matches
        </span>
      </h2>

      {/* Matches */}
      <div className="grid gap-4 max-w-7xl mx-auto grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {dummyMatches.map((match) => (
          <div key={match.id} className="flex flex-col items-center">
            {/* Card */}
            <div className="rounded-[20px] overflow-hidden shadow-lg w-full max-w-[338px]">
              {/* Image */}
              <div className="relative w-full h-[220px] min-h-[220px]">
                <Image
                  src="/png/image.png"
                  alt={match.name}
                  width={338}
                  height={220}
                  className="w-full h-full object-cover"
                />

                {/* Centered Play Icon */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M20 40C25.3043 40 30.3914 37.8929 34.1421 34.1421C37.8929 30.3914 40 25.3043 40 20C40 14.6957 37.8929 9.60859 34.1421 5.85786C30.3914 2.10714 25.3043 0 20 0C14.6957 0 9.60859 2.10714 5.85786 5.85786C2.10714 9.60859 0 14.6957 0 20C0 25.3043 2.10714 30.3914 5.85786 34.1421C9.60859 37.8929 14.6957 40 20 40ZM18.8875 12.92C18.511 12.6688 18.0734 12.5245 17.6213 12.5026C17.1692 12.4806 16.7197 12.5818 16.3206 12.7953C15.9215 13.0088 15.5879 13.3267 15.3553 13.715C15.1227 14.1033 14.9999 14.5474 15 15V25C14.9999 25.4526 15.1227 25.8967 15.3553 26.285C15.5879 26.6733 15.9215 26.9912 16.3206 27.2047C16.7197 27.4182 17.1692 27.5194 17.6213 27.4974C18.0734 27.4755 18.511 27.3312 18.8875 27.08L26.3875 22.08C26.7299 21.8517 27.0106 21.5424 27.2048 21.1795C27.399 20.8167 27.5006 20.4115 27.5006 20C27.5006 19.5885 27.399 19.1833 27.2048 18.8205C27.0106 18.4576 26.7299 18.1483 26.3875 17.92L18.8875 12.92Z"
                      fill="white"
                    />
                  </svg>
                </div>
              </div>

              {/* Footer */}
              <div
                className="py-6 px-6 text-black"
                style={{
                  background:
                    "linear-gradient(180deg, #70602C 0%, #D2BF91 50%, #70602C 100%)",
                  borderBottomLeftRadius: "20px",
                  borderBottomRightRadius: "20px",
                }}
              >
                <div className="flex justify-between gap-4">
                  {/* Name and Skill */}
                  <div className="flex flex-col">
                    <h3 className="text-base font-semibold leading-tight">
                      {match.name}
                    </h3>
                    <p className="text-[13px] font-medium whitespace-nowrap truncate">
                      {match.skill}
                    </p>
                  </div>

                  {/* Button */}
                  <button className="bg-white text-[#000] rounded-xl px-4 py-1 text-sm font-semibold shadow whitespace-nowrap">
                    Message
                  </button>
                </div>
              </div>
            </div>

            {/* Match % */}
            <div
              className="mt-4 font-poppins font-bold text-[40px] leading-[110.25%] text-center"
              style={{
                background:
                  "linear-gradient(90deg, #70602C 0%, #D2BF91 50%, #70602C 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {match.match}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

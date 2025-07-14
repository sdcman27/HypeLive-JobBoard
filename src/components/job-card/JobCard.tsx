"use client";

import Image from "next/image";
import { MapPin, Eye } from "lucide-react";
import { EditCircleIcon } from "@/assets/svgs";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface JobCardProps {
  title: string;
  company: string;
  location: string;
  views: number;
  type: string;
  applied: number;
  term: string;
  salary: string;
  logo: string;
}

const JobCard: React.FC<JobCardProps> = ({
  title,
  company,
  location,
  views,
  type,
  applied,
  term,
  salary,
  logo,
}) => {
  const router = useRouter();
  const [openDropdown, setOpenDropdown] = useState(false);

  return (
    <div
      className="w-full px-6 py-4 flex sm:flex-row flex-col sm:items-start items-start sm:justify-between gap-4 text-black rounded-[20px] relative"
      style={{
        background:
          "linear-gradient(270deg, #70602C 0%, #D2BF91 48.33%, #70602C 100%)",
      }}
    >
      {/* Left Section */}
      <div className="flex sm:flex-row flex-col items-start gap-4 w-full">
        <div className="flex-shrink-0">
          <Image
            src={logo}
            alt="company logo"
            width={84}
            height={84}
            className="rounded-md"
          />
        </div>

        <div className="flex-1">
          <h3 className="font-bold text-lg">{title}</h3>
          <p className="text-sm font-medium text-black/80 mt-1">{company}</p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-black/70 mt-2">
            <div className="flex items-center gap-">
              <MapPin className="w-4 h-4" />
              {location}
            </div>
            <div className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {views} views
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-1 text-sm text-black/70">
            <span>● {type}</span>
            <span>● {applied} applied</span>
          </div>
        </div>
      </div>

      {/* Right Section: Dropdown + Term/Salary */}
      <div className="flex flex-col sm:items-end items-start w-full sm:w-auto mt-4 sm:mt-0">
        {/* Dropdown Icon */}

        <div className="relative self-end sm:self-auto mb-2 sm:mb-0">
          <button
            className="text-black/60"
            onClick={() => setOpenDropdown((prev) => !prev)}
          >
            <EditCircleIcon />
          </button>

          {openDropdown && (
            <div className="absolute top-8 right-0 w-36 bg-white shadow-md rounded-md z-20">
              <button
                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                onClick={() => alert(`Edit ${title}`)}
              >
                Edit Job
              </button>
              <button
                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap"
                onClick={() =>
                  router.push(
                    "/dashboard/manage-campaigns/posted-jobs/view-applicants"
                  )
                }
              >
                View Applicants
              </button>
            </div>
          )}
        </div>

        {/* Term and Salary */}
        <div className="mt-1 text-left sm:text-right border-t sm:border-none border-black/20 pt-3 sm:pt-0 w-full sm:w-auto">
          <p className="text-[10px] uppercase tracking-wide text-black mb-1">
            Term
          </p>
          <p className="font-semibold text-[#0A1629] text-sm mb-1">{term}</p>
          <p className="text-[#00CE7C] font-extrabold text-base">{salary}</p>
        </div>
      </div>
    </div>
  );
};

export default JobCard;

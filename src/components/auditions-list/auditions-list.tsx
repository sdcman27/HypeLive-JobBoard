import Image from "next/image"
import Link from "next/link";
import React from "react";
interface Audition {
    id: string;
    name: string;
    email: string;
    image: string;
    date: string;
    campaign: string;
    time: string;
    category: string;
  }
  interface AuditionsListProps {
    auditions: Audition[];
    pendingAuditions?: boolean;
    pastAuditions?: boolean;
    onClick?: React.MouseEventHandler<HTMLButtonElement>
  }
const AuditionsList:React.FC<AuditionsListProps> = ({auditions,pendingAuditions,pastAuditions,onClick})=>{
    return(
        <>
        {auditions.map((audition) => (
          <div key={audition.id} className="flex items-center bg-white rounded-xl shadow-lg p-4">

            {/* Profile Image */}
            <Image src={audition.image} alt={audition.name} width={50} height={50} className="rounded-full w-10 h-10" />

            {/* User Info */}
            <div className="ml-4">
              <h3 className="text-black font-bold text-sm">{audition.name}</h3>
              <p className="text-gray-600 text-sm">{audition.email}</p>
            </div>

            {/* Audition Details */}
            <div className="grid grid-cols-4 gap-4 flex-1 text-center">
              <div>
                <p className="text-gray-400 text-sm">Date</p>
                <p className="text-black font-medium text-sm">{audition.date}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Campaign Name</p>
                <p className="text-black font-medium text-sm">{audition.campaign}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Time</p>
                <p className="text-black font-medium text-sm">{audition.time}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Category</p>
                <p className="text-black font-medium text-sm">{audition.category}</p>
              </div>
            </div>

            {/* View Button */}
            {pendingAuditions &&
                <Link href={`/dashboard/auditions/pending-auditions/${audition.id}`} className="ml-6 text-center px-2 w-28 py-1 bg-theme text-white rounded-full cursor-pointer shadow-md hover:scale-105 transition">
                Start
                </Link>
            }
            {pastAuditions &&
                 <Link href={""} className="ml-6 px-2 w-28 py-1 bg-theme text-white rounded-full cursor-pointer shadow-md hover:scale-105 transition">
                 View
                 </Link>
            }
          </div>
        ))}
      </>
    )
}
export default AuditionsList
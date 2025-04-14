"use client"
import { useScheduleAudition } from "@/lib/hooks/useAuditions";
import { IAuditionsList } from "@/types/IAuditions";
import Image from "next/image"
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

interface AuditionsListProps {
  auditions: IAuditionsList[];
  pendingAuditions?: boolean;
  pastAuditions?: boolean;
}
const AuditionsList: React.FC<AuditionsListProps> = ({ auditions, pendingAuditions, pastAuditions }) => {
  const router = useRouter()
  const { data,mutate, isSuccess } = useScheduleAudition();
  const handleSchedule = (JOBID:string, USERID:string)=>{
    mutate({
      talentUserId:USERID,
      jobId:JOBID
    })
  }
  if(isSuccess){
    console.log(data, "yhi h");
  }
  useEffect(()=>{
    if(isSuccess && data?.audition?.id){
      // console.log(pendingAuditions,pastAuditions,"user type")
      if(pastAuditions){
        router.push(`/dashboard/auditions/past-auditions/${data?.audition?.id}`)
      }
      else{
        router.push(`/dashboard/auditions/pending-auditions/${data?.audition?.id}`)

      }

    }
  },[data,isSuccess,router])
  
  return (
    <>
      {auditions
        .filter((audition) => audition?.id) // skip items without ID
        .map((audition) => (
          <div key={audition.id} className="grid grid-cols-[1fr_4fr] bg-white rounded-xl shadow-lg p-4" style={{ width: "max-content" }}>
            <div className="flex items-center">
              {/* Profile Image */}
              <Image src={audition?.talentAvatar || "/dummy-user.avif"} alt={audition?.talentUsername || "avatar"} width={50} height={50} className="rounded-full w-10 h-10 object-cover flex-none" />

              {/* User Info */}
              <div className="ml-4 min-w-[100px]">
                <h3 className="text-black font-bold text-sm capitalize">{audition?.fullName || "N/A"}</h3>
                <p className="text-gray-600 text-sm">{audition?.talentUsername || "N/A"}</p>
              </div>
            </div>
            {/* Audition Details */}
            <div className="w-full flex items-center">
              <div className="flex  w-full gap-4  text-center">
                <div className="min-w-[150px]">
                  <p className="text-gray-400 text-sm">Date</p>
                  <p className="text-black font-medium text-sm">{audition?.createdAt ? audition.createdAt.split("T")[0] : "N/A"}</p>
                </div>
                <div className="min-w-[150px]">
                  <p className="text-gray-400 text-sm">Campaign Name</p>
                  <p className="text-black font-medium text-sm">{audition?.campaignName || "N/A"}</p>
                </div>
                <div className="min-w-[150px]">
                  <p className="text-gray-400 text-sm">Time</p>
                  <p className="text-black font-medium text-sm">{audition?.createdAt ? audition?.createdAt.split("T")[1].split(":").slice(0, 2).join(":") : "N/A"}</p>
                </div>
                <div className="min-w-[150px]">
                  <p className="text-gray-400 text-sm">Category</p>
                  <p className="text-black font-medium text-sm">{audition?.talentCategory || "N/A"}</p>
                </div>
              </div>

              {/* View Button */}
              {pendingAuditions &&
                <div
                //  href={`/dashboard/auditions/pending-auditions/${audition?.id}`}
                   onClick={()=>handleSchedule(audition?.jobId,audition?.talentUserId)} className="ml-6 h-fit text-center px-2 w-28 py-1 bg-theme text-white rounded-full cursor-pointer shadow-md hover:scale-105 transition">
                  Start
                </div>
              }
              {pastAuditions &&
                <div
                onClick={()=>handleSchedule(audition?.jobId,audition?.talentUserId)}
                //  href={`/dashboard/auditions/past-auditions/${audition.id}`} 
                className="ml-6 h-fit text-center px-2 w-28 py-1 bg-theme text-white rounded-full cursor-pointer shadow-md hover:scale-105 transition">
                  View
                </div>
              }
            </div>
          </div>
        ))}
    </>
  )
}
export default AuditionsList
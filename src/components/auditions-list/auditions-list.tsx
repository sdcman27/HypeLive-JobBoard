"use client";
import { useScheduleAudition } from "@/lib/hooks/useAuditions";
import { IAuditionsList } from "@/types/IAuditions";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

interface AuditionsListProps {
  auditions: IAuditionsList[];
  pendingAuditions?: boolean;
  pastAuditions?: boolean;
}
const AuditionsList: React.FC<AuditionsListProps> = ({
  auditions,
  pendingAuditions,
  pastAuditions,
}) => {
  console.log(pendingAuditions);
  const router = useRouter();
  const { data, mutate, isSuccess } = useScheduleAudition();
  const handleSchedule = (JOBID: string, USERID: string) => {
    mutate({
      talentUserId: USERID,
      jobId: JOBID,
    });
  };
  if (isSuccess) {
    console.log(data, "yhi h");
  }

  useEffect(() => {
    if (isSuccess && data?.audition?.id) {
      if (pastAuditions) {
        router.push(
          `/dashboard/auditions/past-auditions/${data?.audition?.id}`
        );
      } else {
        router.push(
          `/dashboard/auditions/pending-auditions/${data?.audition?.id}`
        );
      }
    }
  }, [data, isSuccess, router, pastAuditions]);

  return (
    <div className="flex justify-between flex-wrap gap-6">
      {auditions
        .filter((audition) => audition?.id) // skip items without ID
        .map((audition) => (
          <div
            key={audition?.id}
            className="text-black cursor-pointer max-w-[255px] w-full rounded-xl overflow-hidden shadow-lg"
            onClick={() =>
              handleSchedule(audition?.jobId, audition?.talentUserId)
            }
          >
            <Image
              src={audition?.talentAvatar}
              alt="user"
              width={280}
              height={140}
              className="w-full h-[180px] object-cover bg-black"
            />
            <div className="pb-4 px-4 bg-golden pt-2">
              <div>
                <h3 className="text-lg font-semibold line-clamp-1 capitalize">
                  {audition?.fullName || "N/A"}
                </h3>
              </div>
            </div>
          </div>
        ))}
    </div>
  );
};
export default AuditionsList;

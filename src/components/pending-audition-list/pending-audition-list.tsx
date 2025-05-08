"use client"
import { useScheduleAudition } from "@/lib/hooks/useAuditions";
import { IAuditionsList } from "@/types/IAuditions";
import Image from "next/image"
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

interface AuditionsListProps {
    auditions: IAuditionsList[];
    pendingAuditions?: boolean;
    pastAuditions?: boolean;
}

const ITEMS_PER_PAGE = 10;
const PendingAuditionsList: React.FC<AuditionsListProps> = ({ auditions }) => {

    const [currentPage, setCurrentPage] = React.useState(1);
    
    //   console.log(pendingAuditions);
    const router = useRouter()
    const { data, mutate, isSuccess } = useScheduleAudition();
    const handleSchedule = (JOBID: string, USERID: string) => {
        mutate({
            talentUserId: USERID,
            jobId: JOBID
        })
    }
    if (isSuccess) {
        console.log(data, "yhi h");
    }
    useEffect(() => {
        if (isSuccess && data?.audition?.id) {
            // console.log(pendingAuditions,pastAuditions,"user type")

            router.push(`/dashboard/auditions/pending-auditions/${data?.audition?.id}`)

        }
    }, [data, isSuccess, router])

    const totalPages = Math.ceil(auditions.length / ITEMS_PER_PAGE);
    const paginatedData = auditions.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    return (
        <div className="overflow-x-auto p-4 bg-zinc-900 text-white rounded-xl shadow-md">
            <table className="min-w-full table-auto border-collapse text-sm sm:text-base">
                <thead className="border-b border-[#6a6f3a] ">
                    <tr>
                        <th className="px-4 py-2 text-left whitespace-nowrap font-[600] tracking-wider">Profile</th>
                        <th className="px-4 py-2 text-left whitespace-nowrap font-[600] tracking-wider">Full Name</th>
                        {/* <th className="px-4 py-2 text-left whitespace-nowrap font-[600] tracking-wider">Username</th> */}
                        <th className="px-4 py-2 text-left whitespace-nowrap font-[600] tracking-wider">Campaign</th>
                        <th className="px-4 py-2 text-left whitespace-nowrap font-[600] tracking-wider">Phone</th>
                        <th className="px-4 py-2 text-left whitespace-nowrap font-[600] tracking-wider">Status</th>
                        <th className="px-4 py-2 text-left whitespace-nowrap font-[600] tracking-wider">Updated At</th>
                    </tr>
                </thead>
                <tbody>
                    {paginatedData
                        .filter((audition) => audition?.id)
                        .map((audition) => (
                            <tr
                                key={audition?.id}
                                className="border-b border-zinc-700 hover:bg-zinc-800 cursor-pointer"
                                onClick={() => handleSchedule(audition?.jobId, audition?.talentUserId)}
                            >
                                <td className="px-4 py-3 flex items-center gap-2 capitalize w-max">
                                    <Image
                                        src={audition?.talentAvatar || "/dummy-user.avif"}
                                        alt="user"
                                        width={48}
                                        height={48}
                                        className="rounded-full w-12 h-12 object-cover bg-black"
                                    />
                                    <p className="text-primary">{audition?.talentUsername || "N/A"}</p>
                                </td>
                                <td className="px-4 py-3 capitalize w-max">{audition?.fullName || "N/A"}</td>
                                <td className="px-4 py-3 capitalize w-max">{audition?.campaignName || "N/A"}</td>
                                <td className="px-4 py-3 w-max">{audition?.phoneNumber || "N/A"}</td>
                                <td className="px-4 py-3 capitalize w-max">
                                    <span className="bg-[#64522e] text-sm px-3 py-1 rounded-full text-yellow-200 border border-yellow-200">
                                        {audition?.status || "N/A"}
                                    </span>
                                </td>
                                <td className="px-4 py-3 w-max">
                                    {new Date(audition?.updatedAt).toISOString().split("T")[0]}
                                </td>
                            </tr>
                        ))}
                </tbody>
            </table>
            {/* Pagination controls */}
            <div className="flex justify-center mt-4 space-x-2">
                <button
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 bg-yellow-700 text-white rounded disabled:opacity-50"
                >
                    Prev
                </button>

                <span className="px-4 py-1 text-white">
                    Page {currentPage} of {totalPages}
                </span>

                <button
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 bg-yellow-700 text-white rounded disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>


    )
}
export default PendingAuditionsList
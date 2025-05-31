"use client"
import React from "react";
import Link from "next/link";
import Image from "next/image";
import HiresUserCard from "@/components/list-of-hires/hires-card";
import { useHiredList } from "@/lib/hooks/useCampaigns";

const ITEMS_PER_PAGE = 6;
const HiresListClient = () => {
    const { data: hiredList, isLoading, error } = useHiredList();
    console.log(hiredList, "hiredList")


    const [currentPage, setCurrentPage] = React.useState(1);
    const totalPages = hiredList ? Math.ceil(hiredList?.length / ITEMS_PER_PAGE) : 1;

    // for pagination
    const handlePrev = () => {
        setCurrentPage((prev) => Math.max(prev - 1, 1));
    };

    const handleNext = () => {
        setCurrentPage((prev) => Math.min(prev + 1, totalPages));
    };

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentItems = hiredList?.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    if (error) {
        return <p className="mt-6">Error in fetching hired list..!!</p>
    }

    if (isLoading) return <p className="mt-6">Loading hires...</p>;
    return (
        <>
            <h1 className="mt-6 mb-4 text-xl font-semibold">List Of Hires</h1>
            <div className="bg-[#232428] p-6 rounded-xl">
                <div className="flex justify-end gap-4">
                </div>
                <div className="flex items-center justify-between mb-4">
                    <h1 className="sm:text-2xl text-xl font-bold text-[#E1C258]">Past Hires</h1>
                    <button className="flex items-center bg-[#E1C258] py-2.5 text-black text-sm font-semibold px-3 rounded-md gap-2">
                        <Image src="/svg/add.svg" alt="add" width={24} height={24} />
                        <span>Add Employee</span>
                    </button>
                </div>
                <div className="">
                    <div className="space-y-4 grid xl:grid-cols-3 lg:grid-cols-2 gap-4">
                        {currentItems?.map((user) => (
                            <Link href={`/dashboard/manage-campaigns/hires-list/${user?.userId}`} key={user?.userId} className="w-full">
                                {/* <UserListUi campaignName={user.campaignName} imageUrl={user.image} alt={user.name} email={user.email} gender={user.gender} category={user.category} age={user.age} location={user.location} userName={user.name} /> */}
                                <HiresUserCard {...user} />
                            </Link>
                        ))}
                    </div>
                    <div className="flex justify-center items-center gap-4 mt-6">
                        <button
                            onClick={handlePrev}
                            disabled={currentPage === 1}
                            className="bg-gray-600 px-4 py-2 text-white rounded disabled:opacity-50"
                        >
                            Previous
                        </button>
                        <span className="text-white">
                            Page {currentPage} of {totalPages}
                        </span>
                        <button
                            onClick={handleNext}
                            disabled={currentPage === totalPages}
                            className="bg-gray-600 px-4 py-2 text-white rounded disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </>

    )
}
export default HiresListClient
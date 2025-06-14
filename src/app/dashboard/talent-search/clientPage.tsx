"use client"
import CustomInput from "@/components/custom-input/custom-input";
import TableListSkeleton from "@/components/skeleton/table-list/table-list";
import UserCardSkeleton from "@/components/skeleton/user-card/user-card";
import UserCardUi from "@/components/user-card-ui/userCard-ui";
import UserListUi from "@/components/user-list-ui/userList-ui";
import { useTalentHubCategory, useTalentHubUsersList } from "@/lib/hooks/useTalentSearch";
import { TalentHubSearchFilters } from "@/types/ISearch";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function TalentGrid() {
    const [gridView, setGridView] = useState(true);
    const [advanceFilter, setAdvanceFilter] = useState(false);
    const [category, setCategory] = useState("");
    const [age, setAge] = useState("");
    const [location, setLocation] = useState("");
    const [gender, setGender] = useState("");
    const [followers, setFollowers] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all")


    const [filters, setFilters] = useState<TalentHubSearchFilters>({
        viewType: "list", // default
    });

    const { data, isError: error } = useTalentHubUsersList(filters as TalentHubSearchFilters);
    const { data: categoryData, isError } = useTalentHubCategory();

    if (error) {
        return <div>Error in fetching users list</div>
    }
    console.log(data, "data");

    console.log(categoryData, "category data")
    if (isError) {
        console.error("Error in fetching all categories");
        return <div className="text-red-500">Failed to load categories</div>;
    }
    console.log(selectedCategory, "selected category")


    const handleApplyFilters = () => {
        const payload: TalentHubSearchFilters = {
            viewType: "list",
        };

        if (category && category !== "all") payload.category = category;
        if (age) payload.age = Number(age);
        if (location) payload.location = location;
        if (gender) payload.gender = gender;
        if (followers) payload.followerCount = Number(followers);

        setFilters(payload);
    };


    return (
        <div className="bg-black min-h-screen text-white py-6">
            <h2 className="sm:text-xl text-lg font-semibold">Talent Search</h2>
            <section className="bg-[#232428] rounded-xl mt-4 p-8">
                <div className="sm:flex justify-between items-center mb-4">
                    <div className="flex gap-4">
                        <div className="w-[195px] relative">
                            <CustomInput
                                type="text"
                                placeholder="Search"
                                className="w-full py-2 px-4 bg-[#2C2D31] !rounded-xl text-white rounded-lg focus:outline-none"
                            />
                            {/* <Search className="absolute left-3 top-3 text-gray-400" /> */}
                            <Image src={"/svg/search-new.svg"} alt="search" width={18} height={18} className="absolute right-3 top-3" />
                        </div>
                        <div className="relative">
                        <select
                            name="category"
                            id={"category"}
                            className={`w-full h-full max-w-[240px] bg-[#2C2D31] !rounded-xl focus:outline-none py-2 pr-2 pl-3 cursor-pointer appearance-none`}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <option className="bg-black" value="all">All Category</option>
                            {categoryData?.map((category, index) => (
                                <option className="bg-black" key={index} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                        <Image src={"/svg/dropdown.svg"} alt="arrow" width={20} height={20} className="absolute right-3 top-3" />
                        </div>

                    </div>
                    {/* advance filter */}


                    <div className="sm:flex gap-8 items-center sm:mt-0 mt-2">
                        <div className="flex gap-2 w-fit rounded-full p-1">
                            <button
                                className={`px-4 py-2 flex items-center rounded-xl text-sm cursor-pointer bg-[#2C2D31] ${gridView ? 'border border-white font-semibold' : ''}`}
                                onClick={() => (setGridView(true))}>
                                <Image src={"/svg/grid.svg"} alt="grid" width={20} height={20} className="mr-2" />
                                <span>
                                    Grid View
                                </span>
                            </button>
                            <button
                                className={`px-4 py-2 flex items-center rounded-xl text-sm cursor-pointer bg-[#2C2D31] ${!gridView ? 'border border-white font-semibold' : ''}`}
                                onClick={() => setGridView(false)}>
                                <Image src={"/svg/list.svg"} alt="grid" width={20} height={20} className="mr-2" />
                                <span> List View</span>

                            </button>

                        </div>
                            <button className="bg-golden text-black px-4 py-2 rounded-xl cursor-pointer whitespace-nowrap font-semibold sm:mt-0 mt-2" onClick={() => setAdvanceFilter(true)}>Advance Filters</button>
                    </div>
                </div>
                {advanceFilter &&
                    <div className="bg-[#2C2D31] text-white p-6 rounded-xl shadow-lg w-full max-w-4xl mx-auto sm:mt-8 mt-4 relative">
                        <h2 className="text-lg font-semibold mb-4">Advanced Filters</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
                            {/* Category Dropdown */}
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full p-3 border border-primary bg-transparent !rounded-md text-white focus:outline-none"
                            >
                                <option className="bg-black" value="all">All Category</option>
                                {categoryData?.map((cat, idx) => (
                                    <option key={idx} value={cat} className="bg-black">
                                        {cat}
                                    </option>
                                ))}
                            </select>

                            {/* Age Input */}
                            <input
                                type="number"
                                placeholder="Age"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                className="w-full p-3 border border-primary bg-transparent !rounded-md text-white placeholder-gray-400 focus:outline-none"
                            />

                            {/* Location Input */}
                            <input
                                type="text"
                                placeholder="Location"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="w-full p-3 border border-primary bg-transparent !rounded-md text-white placeholder-gray-400 focus:outline-none"
                            />

                            {/* Gender Dropdown */}
                            <select
                                value={gender}
                                onChange={(e) => setGender(e.target.value)}
                                className="w-full p-3 border border-primary bg-transparent !rounded-md text-white focus:outline-none"
                            >
                                <option value="" className="bg-black">Gender</option>
                                <option value="male" className="bg-black">Male</option>
                                <option value="female" className="bg-black">Female</option>
                                <option value="other" className="bg-black">Other</option>
                            </select>

                            {/* Follower Count Input */}
                            <input
                                type="number"
                                placeholder="Follower Count"
                                value={followers}
                                onChange={(e) => setFollowers(e.target.value)}
                                className="w-full p-3 border border-primary bg-transparent !rounded-md text-white placeholder-gray-400 focus:outline-none"
                            />
                        </div>

                        {/* Apply Filters Button */}
                        <div className="mt-6 flex justify-end">
                            <button
                                className="bg-golden cursor-pointer text-black font-semibold px-6 py-2 rounded-md hover:opacity-80 transition"
                                onClick={handleApplyFilters}
                            >
                                Apply Filters
                            </button>
                        </div>

                        <X className="absolute top-4 right-4 cursor-pointer" onClick={() => setAdvanceFilter(false)} />
                    </div>
                }
                {gridView ?
                    <div className={`flex mt-8 justify-center ${gridView ? 'flex-wrap gap-6' : ' flex-col gap-4'}`}>
                        {!data ?
                            <>
                                <UserCardSkeleton />
                                <UserCardSkeleton />
                                <UserCardSkeleton />
                            </>
                            :
                            (() => {
                                const filteredTalent = data?.data?.filter((talent) =>
                                    selectedCategory === "all"
                                        ? true
                                        : talent.category === selectedCategory
                                ) || [];

                                if (filteredTalent.length === 0) {
                                    return (
                                        <div className="text-white text-lg">
                                            No records found
                                        </div>
                                    );
                                }

                                return filteredTalent.map((talent) => (
                                    <Link
                                        href={`/dashboard/talent-search/profile-details/${talent.userId}`}
                                        key={talent.userId}
                                    >

                                        <UserCardUi
                                            imageUrl={talent.avatar}
                                            alt={talent.username}
                                            userName={talent.username}
                                            role={talent.category}
                                        />
                                    </Link>
                                ));
                            })()}

                    </div>
                    :
                    <div className="flex flex-col mt-8 overflow-x-auto" style={{ scrollbarWidth: "thin" }}>
                        <div className="w-full max-w-6xl space-y-4 grid gap-1">
                            {!data ?
                                <>
                                    <TableListSkeleton />
                                    <TableListSkeleton />
                                    <TableListSkeleton />
                                </>
                                :
                                (() => {
                                    const filteredTalent = data?.data?.filter((talent) =>
                                        selectedCategory === "all"
                                            ? true
                                            : talent.category === selectedCategory
                                    ) || [];

                                    if (filteredTalent.length === 0) {
                                        return (
                                            <div className="text-white text-white text-lg">
                                                No records found
                                            </div>
                                        );
                                    }

                                    return filteredTalent.map((user) => (
                                        <Link
                                            href={`/dashboard/talent-search/profile-details/${user.userId}`}
                                            key={user.userId}
                                        >
                                            <UserListUi imageUrl={user?.avatar} alt={user?.username} email={user?.fullName} gender={user.gender} category={user.category} age={user.age} location={user.location} userName={user?.username} />


                                        </Link>
                                    ));
                                })()}
                        </div>
                    </div>
                }
            </section>
        </div>
    );
}

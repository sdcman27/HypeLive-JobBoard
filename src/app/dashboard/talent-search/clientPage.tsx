"use client"
import CustomInput from "@/components/custom-input/custom-input";
import SelectDropdown from "@/components/select-dropdown/select-dropdown";
import UserCardUi from "@/components/user-card-ui/userCard-ui";
import UserListUi from "@/components/user-list-ui/userList-ui";
import { useTalentHubUsersList } from "@/lib/hooks/useTalentSearch";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const talents = [
    { name: "Jason Price", role: "Dance (Hip Hop)", image: "/png/jason.png" },
    { name: "Duane Dean", role: "Dance (Hip Hop)", image: "/png/duane.png" },
    { name: "Jonathan Barker", role: "Dance (Hip Hop)", image: "/png/jonathan.png" },
    { name: "Rosie Glover", role: "Dance (Hip Hop)", image: "/png/rosie.png" },
    { name: "Patrick Greer", role: "Dance (Group)", image: "/png/patrick.png" },
    { name: "Darrell Ortega", role: "Dance (Hip Hop)", image: "/png/darrel.png" },
];

export default function TalentGrid() {
    const [gridView, setGridView] = useState(true);
    const [advanceFilter, setAdvanceFilter] = useState(false);
    const [category, setCategory] = useState("");
    const [age, setAge] = useState("");
    const [location, setLocation] = useState("");
    const [gender, setGender] = useState("");
    const [followers, setFollowers] = useState("");

    const [viewType, setViewType] = useState("grid");
    const { data, isLoading, isError } = useTalentHubUsersList(viewType);
    console.log(data,"data")


    return (
        <div className="bg-black min-h-screen text-white p-6">

            <div className="flex justify-end gap-4">
                <div className="w-[195px]">
                    <CustomInput
                        type="text"
                        placeholder="Search"
                        className="w-full py-2 px-4 bg-gray-800 text-white rounded-lg focus:outline-none"
                    />
                    <Search className="absolute left-3 top-3 text-gray-400" />
                </div>
                
                    <SelectDropdown options={categoryCollection} name="category" id="category" className="!w-[195px]" />
                   
              
                <button className="bg-theme px-4 py-2 rounded-lg cursor-pointer" onClick={() => setAdvanceFilter(true)}>Advance Filters</button>
            </div>
            {/* advance filter */}
            {!gridView && advanceFilter &&
                <div className="bg-[#141714] text-white p-6 rounded-xl shadow-lg w-full max-w-4xl mx-auto sm:mt-8 mt-4 relative">
                    <h2 className="text-lg font-semibold mb-4">Advanced Filters</h2>
                    <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                        {/* Category Dropdown */}
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full p-3 border border-primary bg-transparent !rounded-md text-white focus:outline-none"
                        >
                            <option value="" className="bg-black">Category</option>
                            <option value="Dance" className="bg-black">Dance</option>
                            <option value="Music" className="bg-black">Music</option>
                            <option value="Sports" className="bg-black">Sports</option>
                        </select>

                        {/* Age Dropdown */}
                        <select
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            className="w-full p-3 border border-primary bg-transparent !rounded-md text-white focus:outline-none"
                        >
                            <option value="" className="bg-black">Age</option>
                            <option value="18-25" className="bg-black">18-25</option>
                            <option value="26-35" className="bg-black">26-35</option>
                            <option value="36+" className="bg-black">36+</option>
                        </select>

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
                            <option value="Male" className="bg-black">Male</option>
                            <option value="Female" className="bg-black">Female</option>
                            <option value="Other" className="bg-black">Other</option>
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
                        <button className="bg-theme cursor-pointer text-black font-semibold px-6 py-2 rounded-md hover:opacity-80 transition">
                            Apply Filters
                        </button>
                    </div>
                    <X className="absolute top-4 right-4 cursor-pointer" onClick={() => setAdvanceFilter(false)} />
                </div>
            }
            <div className="flex gap-8 items-center my-6">
                <h1 className="text-2xl font-bold">Talent</h1>
                <div className="flex gap-2 bg-light w-fit rounded-full p-1">
                    <button
                        className={`px-4 py-2 rounded-full text-sm cursor-pointer ${gridView ? 'bg-theme font-semibold' : 'bg-transparent text-black'}`}
                        onClick={() => ( setGridView(true), setAdvanceFilter(false) )}>
                        Grid View
                    </button>
                    <button
                        className={`px-4 py-2 rounded-full text-sm cursor-pointer ${!gridView ? 'bg-theme font-semibold' : 'bg-transparent text-black'}`}
                        onClick={() => setGridView(false)}>
                        List View
                    </button>
                </div>
            </div>
            {gridView ?
                <div className={`grid ${gridView ? 'lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6' : 'flex flex-col gap-4'}`}>
                    {talents.map((talent, index) => (
                        <Link href={`/dashboard/talent-search/profile-details/1`} key={index}>
                            <UserCardUi imageUrl={talent.image} alt={talent.name} userName={talent.name} role={talent.role} />
                        </Link>
                    ))}
                </div>
                :
                <div className="bg-black flex flex-col py-4">
                    <div className="w-full max-w-6xl space-y-4">
                        {usersList.map((user, index) => (
                            <UserListUi key={index} imageUrl={user.image} alt={user.name} email={user.email} gender={user.gender} category={user.category} age={user.age} location={user.location} userName={user.name} />
                        ))}
                    </div>
                </div>
            }
        </div>
    );
}
const usersList = [
    {
        name: "Evan Yates",
        email: "evanyates@gmail.com",
        gender: "Male",
        category: "Dance (Hip Hop)",
        age: 25,
        location: "Miami, Florida",
        campaignName:"T-Mobile",
        image: "/png/jason.png", // Change this to your actual image path
    },
    {
        name: "Evan Yates",
        email: "evanyates@gmail.com",
        gender: "Male",
        category: "Dance (Hip Hop)",
        age: 25,
        location: "Miami, Florida",
        campaignName:"T-Mobile",
        image: "/png/jason.png", // Change this to your actual image path
    },
    {
        name: "Evan Yates",
        email: "evanyates@gmail.com",
        gender: "Male",
        category: "Dance (Hip Hop)",
        age: 25,
        location: "Miami, Florida",
        campaignName:"T-Mobile",
        image: "/png/jason.png", // Change this to your actual image path
    },
    {
        name: "Evan Yates",
        email: "evanyates@gmail.com",
        gender: "Male",
        category: "Dance (Hip Hop)",
        age: 25,
        location: "Miami, Florida",
        campaignName:"T-Mobile",
        image: "/png/jason.png", // Change this to your actual image path
    },
]
const categoryCollection = [
    {
        key:"1",
        value:"category",
        label:"Category"
    },
    {
        key:"2",

        value:"a",
        label:"A"
    },
    {
        key:"3",

        value:"b",
        label:"B"
    },
]
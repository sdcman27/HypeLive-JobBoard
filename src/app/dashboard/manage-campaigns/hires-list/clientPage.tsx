"use client"
import React from "react";
import UserListUi from "@/components/user-list-ui/userList-ui";
import CustomInput from "@/components/custom-input/custom-input";
import SelectDropdown from "@/components/select-dropdown/select-dropdown";
import { Search } from "lucide-react";
import Link from "next/link";


const HiresListClient = () =>{
        const [gridView, setGridView] = React.useState(true);    
    return(
        <>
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
                           
                      
                        <button className="bg-theme px-4 py-2 rounded-lg cursor-pointer">Advance Filters</button>
                    </div>
        <div className="flex gap-8 items-center my-6">
                <h1 className="text-2xl font-bold">Hires</h1>
                <div className="flex gap-2 bg-light w-fit rounded-full p-1">
                    <button
                        className={`px-4 py-2 rounded-full text-sm cursor-pointer ${gridView ? 'bg-theme font-semibold' : 'bg-transparent text-black'}`}
                        onClick={() => ( setGridView(true))}
                        >
                        Grid View
                    </button>
                    <button
                        className={`px-4 py-2 rounded-full text-sm cursor-pointer ${!gridView ? 'bg-theme font-semibold' : 'bg-transparent text-black'}`}
                        onClick={() => setGridView(false)}>
                        List View
                    </button>
                </div>
            </div>
           <div className="bg-black flex flex-col py-4">
                    <div className="w-full max-w-6xl space-y-4 grid gap-2">
                        {usersList.map((user, index) => (
                            <Link href={`/dashboard/manage-campaigns/hires-list/1}`} key={index}>
                            <UserListUi  campaignName={user.campaignName} imageUrl={user.image} alt={user.name} email={user.email} gender={user.gender} category={user.category} age={user.age} location={user.location} userName={user.name} />
                            </Link>
                        ))}
                    </div>
                </div>
        </>
    )
}
export default HiresListClient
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
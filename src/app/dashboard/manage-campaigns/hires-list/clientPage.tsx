"use client"
import React from "react";
import Link from "next/link";
import Image from "next/image";
import HiresUserCard from "@/components/list-of-hires/hires-card";


const HiresListClient = () => {
    return (
        <>
        <h1 className="mt-6 mb-4 text-xl font-semibold">List Of Hires</h1>
        <div className="bg-[#232428] p-6 rounded-xl">
            <div className="flex justify-end gap-4">
                {/* <div className="w-[195px]">
                    <CustomInput
                        type="text"
                        placeholder="Search"
                        className="w-full py-2 px-4 bg-gray-800 text-white rounded-lg focus:outline-none"
                    />
                    <Search className="absolute left-3 top-3 text-gray-400" />
                </div> */}

                {/* <SelectDropdown options={categoryCollection} name="category" id="category" className="!w-[195px]" />


                <button className="bg-theme px-4 py-2 rounded-lg cursor-pointer">Advance Filters</button> */}
            </div>
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold text-[#E1C258]">Past Hires</h1>
                <button className="flex items-center bg-[#E1C258] py-2.5 text-black text-sm font-semibold px-3 rounded-md gap-2">
                    <Image src="/svg/add.svg" alt="add" width={24} height={24} />
                    <span>Add Employee</span>
                </button>
            </div>
            <div className="">
                <div className="space-y-4 grid xl:grid-cols-3 lg:grid-cols-2 gap-4">
                    {userData.map((user, index) => (
                        <Link href={`/dashboard/manage-campaigns/hires-list/1}`} key={index} className="w-full">
                            {/* <UserListUi campaignName={user.campaignName} imageUrl={user.image} alt={user.name} email={user.email} gender={user.gender} category={user.category} age={user.age} location={user.location} userName={user.name} /> */}
                            <HiresUserCard {...user} />
                        </Link>
                    ))}
                </div>
            </div>
        </div>
        </>

    )
}
export default HiresListClient
const userData = [
    {
        name: "Jason Price",
        category: "Category",
        job: "KSwiss Commercial",
        date: "7/27/13",
        email: "jasonprice@gmail.com",
        phone: "(229) 555–0109",
    },
    {
        name: "Jason Price",
        category: "Comedian",
        job: "Nike Commercial",
        date: "7/27/13",
        email: "jasonprice@gmail.com",
        phone: "(229) 555–0109",
    },
    {
        name: "Jason Price",
        category: "HipHop Dance",
        job: "Kays Commercial",
        date: "7/27/13",
        email: "jasonprice@gmail.com",
        phone: "(229) 555–0109",
    },
];
// const usersList = [
//     {
//         name: "Evan Yates",
//         email: "evanyates@gmail.com",
//         gender: "Male",
//         category: "Dance (Hip Hop)",
//         age: 25,
//         location: "Miami, Florida",
//         campaignName: "T-Mobile",
//         image: "/png/jason.png", // Change this to your actual image path
//     },
//     {
//         name: "Evan Yates",
//         email: "evanyates@gmail.com",
//         gender: "Male",
//         category: "Dance (Hip Hop)",
//         age: 25,
//         location: "Miami, Florida",
//         campaignName: "T-Mobile",
//         image: "/png/jason.png", // Change this to your actual image path
//     },
//     {
//         name: "Evan Yates",
//         email: "evanyates@gmail.com",
//         gender: "Male",
//         category: "Dance (Hip Hop)",
//         age: 25,
//         location: "Miami, Florida",
//         campaignName: "T-Mobile",
//         image: "/png/jason.png", // Change this to your actual image path
//     },
//     {
//         name: "Evan Yates",
//         email: "evanyates@gmail.com",
//         gender: "Male",
//         category: "Dance (Hip Hop)",
//         age: 25,
//         location: "Miami, Florida",
//         campaignName: "T-Mobile",
//         image: "/png/jason.png", // Change this to your actual image path
//     },
// ]
// const categoryCollection = [
//     {
//         key: "1",
//         value: "category",
//         label: "Category"
//     },
//     {
//         key: "2",

//         value: "a",
//         label: "A"
//     },
//     {
//         key: "3",

//         value: "b",
//         label: "B"
//     },
// ]
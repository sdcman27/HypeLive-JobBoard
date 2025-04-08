import Image from "next/image"
import ProfileComponent from "../profile";
import { fetchTalentHubUsersList } from "@/lib/api/talentSearch";
import React from "react";
import SearchUsersGlobal from "../search-global/search-global";
import { UserData } from "@/types/ISearch";

export default async function Header() {
    let usersList: UserData[] = [];

    try {
        const data = await fetchTalentHubUsersList("grid");
        console.log(data, "users lelo");
        usersList = Array.isArray(data?.data) ? data.data : [];
    } catch (error) {
        console.error("Error fetching users list:", error);
        usersList = []; // fallback safe value
    }


    console.log(usersList, "users lelo")
    return (
        <div className="py-2 px-4 flex items-center justify-between z-[99] bg-black border-b border-[#515151]">
            <div>
                <Image src="/svg/Hype-Live.svg" alt="logo" width={80} height={45} />
            </div>
            <SearchUsersGlobal Userslist={usersList} />
            <div>
                <ProfileComponent />

            </div>
        </div>
    )
}
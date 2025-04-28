"use client"
import { UserData } from "@/types/ISearch";
import { Mic, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface SearchUsersGlobalProps {
    Userslist: UserData[];
}
const SearchUsersGlobal: React.FC<SearchUsersGlobalProps> = ({ Userslist }) => {
    const [searchTerm, setSearchTerm] = React.useState("");
    const [filteredUsers, setFilteredUsers] = React.useState<UserData[]>([]);
    const [showDropdown, setShowDropdown] = React.useState(false);
    React.useEffect(() => {
        if (searchTerm.length > 0) {
            const filtered = Userslist.filter((user) =>
                user.username?.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredUsers(filtered);
            setShowDropdown(true);
        } else {
            setShowDropdown(false);
        }
    }, [searchTerm, Userslist]);
    console.log(Userslist, "list")
    return (
        <div className="relative">
            <div className="border border-primary rounded-lg flex justify-between h-fit items-center overflow-hidden py-1.5 pr-4 pl-1 bg-[#292720]">
                {/* <Search size={30} className="px-1 py-2 border-r border-primary !rounded-none !border-l-0 !border-t-0 !border-b-0" /> */}
                <input type="search" onChange={(e) => setSearchTerm(e.target.value)} value={searchTerm} placeholder="Search..." className="focus-visible:outline-none focus:border-0 px-2" />
                {/* <Mic size={30} className="px-1 py-2 border-l border-primary !rounded-none !border-r-0 !border-t-0 !border-b-0" /> */}
                <Image src={"/svg/mic.svg"} alt="mic" width={18} height={18} className="mr-2" />
                <Image src={"/svg/search.svg"} alt="search" width={18} height={18} />
            </div>
            {showDropdown && (
                <div className="absolute top-full max-w-[300px] mt-2 w-full bg-[#1a1a1a] border border-gray-700 rounded-md shadow-lg z-50 max-h-80 overflow-auto">
                    {filteredUsers.length > 0 ? (
                        filteredUsers.map((user) => (
                            <Link
                                href={`/dashboard/talent-search/profile-details/${user?.userId}`}
                                onClick={() => setSearchTerm("")}
                                key={user?.userId}
                                className="flex items-center gap-3 px-4 py-2 hover:bg-[#2a2a2a] cursor-pointer"
                            >
                                <Image
                                    src={user?.avatar || "/dummy-user.avif"}
                                    alt={user?.username}
                                    width={40}
                                    height={40}
                                    className="rounded-full w-[40px] h-[40px] object-cover"
                                />
                                <div className="text-white">
                                    <div className="font-medium">@{user?.username}</div>
                                    <div className="text-sm text-gray-400">{user?.category}</div>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className="text-white px-4 py-2 text-sm">No users found</div>
                    )}
                </div>
            )}
        </div>
    )
}
export default SearchUsersGlobal
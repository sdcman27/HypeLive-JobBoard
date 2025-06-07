import { MoreVertical } from "lucide-react"
import Image from "next/image"
import React from "react"

interface userProp{
    imageUrl: string,
    alt: string,
    userName: string,
    email: string | null | undefined,
    gender: string | null | undefined,
    category: string,
    age: number | null | undefined,
    location: string | undefined,
    campaignName?:string
}

const UserListUi : React.FC<userProp> = ({imageUrl,alt,userName,email,gender,category,age,location,campaignName})=>{
    return(
        <div       
        className="grid grid-cols-[1fr_5fr] gap-4 items-center w-fit justify-between bg-[#2C2D31] text-white shadow-md rounded-xl px-4 py-4 space-x-4"
    >
        <div className="flex items-center space-x-4 min-w-[200px]">
            <Image
                src={imageUrl}
                alt={alt} 
                width={40}
                height={40}
                priority
                className="rounded-full object-cover w-8 h-8"
            />
            <div>
                <h3 className="font-semibold text-sm">{userName ? userName : "--"}</h3>
                <p className="text-xs">{email || "--"}</p>
            </div>
        </div>

        <div className={`flex-1 grid ${campaignName? "grid-cols-[0.8fr_1.5fr_1fr_1fr_1fr_0.2fr]":"grid-cols-[0.8fr_1.5fr_1fr_1fr_0.2fr]"} gap-4 text-sm`}>
            <p className="min-w-[200px]">
                <span className="font-semibold block">Gender:</span> {gender? gender :"--"}
            </p>
            <p className="min-w-[200px] text-[#E1C258]">
                <span className="font-semibold block ">Category:</span> {category ? category :"--"}
            </p>
            <p className="min-w-[100px]">
                <span className="font-semibold block">Full age:</span> {age? age:"--"}
            </p>
            <p className="min-w-[200px]">
                <span className="font-semibold block">Location:</span> {location? location :"--"}
            </p>
            {campaignName &&
            <p className="min-w-[200px]">
                <span className="font-semibold block">Campaign Name:</span> {campaignName}
            </p>
            
            }
        <button className="text-black mr-4 bg-[#F4F9FD] rounded-lg cursor-pointer px-3 py-1">
           <MoreVertical size={24} />
        </button>
        </div>

    </div>
    )
}
export default UserListUi
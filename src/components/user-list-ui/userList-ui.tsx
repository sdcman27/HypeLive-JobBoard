import Image from "next/image"
import React from "react"

interface userProp{
    imageUrl: string,
    alt: string,
    userName: string,
    email: string,
    gender: string,
    category: string,
    age: number,
    location: string,
    campaignName?:string
}

const UserListUi : React.FC<userProp> = ({imageUrl,alt,userName,email,gender,category,age,location,campaignName})=>{
    return(
        <div       
        className="flex gap-4 items-center justify-between bg-white shadow-md rounded-xl px-4 py-4 space-x-4"
    >
        <div className="flex items-center space-x-4">
            <Image
                src={imageUrl}
                alt={alt}
                width={40}
                height={40}
                priority
                className="rounded-full object-cover w-8 h-8"
            />
            <div>
                <h3 className="font-semibold text-sm text-gray-900">{userName}</h3>
                <p className="text-xs text-gray-600">{email}</p>
            </div>
        </div>

        <div className={`flex-1 grid ${campaignName? "grid-cols-[0.8fr_1.5fr_1fr_1fr_1fr_0.2fr]":"grid-cols-[0.8fr_1.5fr_1fr_1fr_0.2fr]"} gap-4 text-gray-600 text-sm`}>
            <p>
                <span className="font-semibold block">Gender:</span> {gender}
            </p>
            <p>
                <span className="font-semibold block">Category:</span> {category}
            </p>
            <p>
                <span className="font-semibold block">Full age:</span> {age}
            </p>
            <p>
                <span className="font-semibold block">Location:</span> {location}
            </p>
            {campaignName &&
            <p>
                <span className="font-semibold block">Campaign Name:</span> {campaignName}
            </p>
            
            }
        </div>

        <button className="text-gray-500 hover:text-gray-700 mr-4 bg-[#F4F9FD] rounded-lg cursor-pointer px-3 py-1">
            ⋮
        </button>
    </div>
    )
}
export default UserListUi
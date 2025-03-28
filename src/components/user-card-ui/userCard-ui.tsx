import { Mail } from "lucide-react"
import Image from "next/image"
import React from "react"

interface userProp{
    imageUrl: string,
    alt: string,
    userName: string,
    role: string,
    profile?: boolean,
}

const UserCardUi: React.FC<userProp> = ({imageUrl,alt,userName,role,profile=false}) =>{
    return(
        <div className="bg-white border border-[#515151] lg:rounded-[18px] rounded-[12px] overflow-hidden shadow-lg max-w-[360px] min-w-[280px] w-full h-fit">
        <div className="relative overflow-hidden">
            <Image src={imageUrl} alt={alt} width={400} height={300} priority className="w-full h-60 object-cover" />
            {!profile &&
            <div className="absolute inset-0 flex items-center justify-center bg-opacity-50">
                <Image src={"/svg/play.svg"} alt="play" width={40} height={40} />
            </div>
            }
        </div>
        <div className="p-4 text-center">
            <h2 className="text-lg font-semibold text-black">{userName}</h2>
            <p className="text-gray-400 text-sm mb-4">{role}</p>
            <button className="mt-2 w-fit py-2 rounded-lg border text-secondary border-[#e5e5e5] cursor-pointer px-6 flex items-center gap-2 mx-auto"><Mail size={16} /><span> Message</span></button>
        </div>
    </div>
    )
}
export default UserCardUi
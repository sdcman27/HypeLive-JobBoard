import { Mic, Search } from "lucide-react";
import Image from "next/image"
import ProfileComponent from "../profile";

export const Header = ()=>{
    return(
        <div className="py-2 px-4 flex items-center justify-between z-[99] bg-black border-b border-[#515151]">
            <div>
                <Image src="/svg/Hype-Live.svg" alt="logo" width={80} height={45} />
            </div>
            <div className="border border-primary rounded-full flex justify-between h-fit items-center overflow-hidden">
            <Search size={30} className="px-1 py-2 border-r border-primary !rounded-none !border-l-0 !border-t-0 !border-b-0" />
                <input type="search" placeholder="Search" className="focus-visible:outline-none focus:border-0 px-2" />
                <Mic size={30} className="px-1 py-2 border-l border-primary !rounded-none !border-r-0 !border-t-0 !border-b-0" />
            </div>
            <div>
          <ProfileComponent />

            </div>
        </div>
    )
}
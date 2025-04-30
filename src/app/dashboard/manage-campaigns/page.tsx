"use client"
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function ManageCampaigns() {
    const [hoverState, setHoverState] = React.useState('')
    return (
        <div className="flex flex-wrap p-6 mt-6 gap-8 h-[90%] rounded-xl bg-[#232428]">
            {cards.map((card, index) => (
                <Link href={card.path} onMouseEnter={()=>setHoverState(card?.title)} onMouseLeave={()=>setHoverState('')} key={index} className="bg-[#2C2D31] text-white w-64 h-fit py-6 hover:bg-[#E1C258] rounded-lg p-4">
                    
                    <Image src={hoverState===card?.title ? card?.whiteIcon: card?.blackIcon} alt={card?.alt} width={44} height={44} className={`mx-auto p-3 rounded-full ${hoverState===card?.title?"bg-black":"bg-[#E1C258]"}`} />
                    <p className={`text-center text-lg font-medium mt-4 text-sm font-semibold ${hoverState===card?.title ? "text-black":"text-white"}`}>{card.title}</p>
                </Link>
            ))}
        </div>
    )
}
const cards = [
    { title: "Create Contract", blackIcon:"/svg/contract-black.svg", whiteIcon:"/svg/contract-white.svg",  alt:"contract", path: "/dashboard/manage-campaigns/create-contract" },
    { title: "List of Hires", blackIcon:"/svg/hires-black.svg", whiteIcon:"/svg/hires-white.svg", alt:"hires", path: "/dashboard/manage-campaigns/hires-list" },
    { title: "Post a job", blackIcon:"/svg/job-black.svg", whiteIcon:"/svg/job-white.svg", alt:"job", path: "/dashboard/manage-campaigns/post-a-job" },
];
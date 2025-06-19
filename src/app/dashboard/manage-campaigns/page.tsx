"use client"
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function ManageCampaigns() {
    const [hoverState, setHoverState] = React.useState('')
    return (
        <section className="h-[90%] rounded-xl bg-[#232428]">
            <div className="flex justify-center flex-wrap sm:p-8 p-6 mt-6 gap-8">
                {cards.map((card, index) => (
                    <Link href={card.path} onMouseEnter={() => setHoverState(card?.title)} onMouseLeave={() => setHoverState('')} key={index} className="!bg-[#2C2D31] text-white w-64 h-fit py-8 bg-golden-hover rounded-lg px-6">

                        <Image src={hoverState === card?.title ? card?.whiteIcon : card?.blackIcon} alt={card?.alt} width={44} height={44} className={`mx-auto p-3 rounded-full ${hoverState === card?.title ? "bg-black" : "bg-golden"}`} />
                        <p className={`text-center text-lg font-medium mt-4 text-sm font-semibold ${hoverState === card?.title ? "text-black" : "text-white"}`}>{card.title}</p>
                    </Link>
                ))}
            </div>
        </section>
    )
}
const cards = [
    { title: "Create Contract", blackIcon: "/svg/contract-black.svg", whiteIcon: "/svg/contract-white.svg", alt: "contract", path: "/dashboard/manage-campaigns/create-contract" },
    { title: "List of Hires", blackIcon: "/svg/hires-black.svg", whiteIcon: "/svg/hires-white.svg", alt: "hires", path: "/dashboard/manage-campaigns/hires-list" },
    { title: "Post a job", blackIcon: "/svg/job-black.svg", whiteIcon: "/svg/job-white.svg", alt: "job", path: "/dashboard/manage-campaigns/post-a-job" },
    { title: "View Posted Jobs", blackIcon: "/svg/job-black.svg", whiteIcon: "/svg/job-white.svg", alt: "job", path: "/dashboard/manage-campaigns/posted-jobs" },
];
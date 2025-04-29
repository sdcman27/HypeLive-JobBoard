"use client"
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Auditions() {
    return (
        <div className="flex flex-wrap sm:mt-12 mt-6 p-6 gap-8 bg-[#232428] h-full rounded-xl">
            {cards.map((card, index) => (
                <Link href={card.path} key={index} className="text-black w-[340px] h-[270px] rounded-xl overflow-hidden shadow-lg">
                    <Image src={card?.imageUrl} alt="user" width={280} height={140} className="h-[160px] w-full object-cover bg-primary" />
                    <div className="pb-6 px-4 bg-primary pt-4 flex justify-between gap-2">
                        <div>
                            <h3 className="text-lg font-semibold">{card.title}</h3>
                            <p className="text-sm !font-normal mt-1 w-[200px]">{card?.desc}</p>
                        </div>
                        <Image src={"/svg/right-arrow.svg"} alt="right-arrow" width={28} height={28} />
                    </div>
                </Link>
            ))}
        </div>
    )
}
const cards = [
    { title: "Create an Audition", imageUrl: "/png/create.png", blackLogo: "/svg/create-black.svg", yellowLogo: "/svg/create-yellow.svg", path: "/dashboard/auditions/create-audition", desc: "Quickly post a new audition and set parameters." },
    { title: "List of Pending Auditions", imageUrl: "/png/pending.png", blackLogo: "/svg/pending-black.svg", yellowLogo: "/svg/pending-yellow.svg", path: "/dashboard/auditions/pending-auditions", desc: "View and manage all auditions awaiting review." },
    { title: "Past Auditions", imageUrl: "/png/past.png", blackLogo: "/svg/past-black.svg", yellowLogo: "/svg/past-yellow.svg", path: "/dashboard/auditions/past-auditions", desc: "Access previously completed auditions." },
];
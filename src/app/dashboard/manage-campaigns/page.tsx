"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const cards = [
  {
    title: "Create Contract",
    blackIcon: "/svg/contract-black.svg",
    whiteIcon: "/svg/contract-white.svg",
    alt: "contract icon",
    path: "/dashboard/manage-campaigns/create-contract",
  },

  {
    title: "List of Hires",
    blackIcon: "/svg/hires-black.svg",
    whiteIcon: "/svg/hires-white.svg",
    alt: "hires icon",
    path: "/dashboard/manage-campaigns/hires-list",
  },
  {
    title: "Post a Job",
    blackIcon: "/svg/job-black.svg",
    whiteIcon: "/svg/job-white.svg",
    alt: "job icon",
    path: "/dashboard/manage-campaigns/post-a-job",
  },
  {
    title: "View Posted Jobs",
    blackIcon: "/svg/job-black.svg",
    whiteIcon: "/svg/job-white.svg",
    alt: "posted jobs icon",
    path: "/dashboard/manage-campaigns/posted-jobs",
  },
  {
    title: "List of Contracts",
    blackIcon: "/svg/contract-black.svg",
    whiteIcon: "/svg/contract-white.svg",
    alt: "list of contracts icon",
    path: "/dashboard/manage-campaigns/list-of-contracts",
  },
];

export default function ManageCampaigns() {
  const [hoverState, setHoverState] = React.useState("");

  return (
    <section className="min-h-screen bg-[#232428] py-12 px-4 rounded-xl">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-10">
          Manage Campaigns
        </h2>

        <div className="flex flex-wrap justify-center gap-8">
          {cards.map((card, index) => {
            const isHovered = hoverState === card.title;

            return (
              <Link
                key={index}
                href={card.path}
                onMouseEnter={() => setHoverState(card.title)}
                onMouseLeave={() => setHoverState("")}
                className={`w-64 rounded-2xl px-6 py-10 transition-all duration-300 hover:scale-[1.03] text-center ${
                  isHovered ? "bg-golden text-black" : "bg-[#2C2D31] text-white"
                }`}
              >
                <div className="flex justify-center">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isHovered ? "bg-black" : "bg-golden"
                    }`}
                  >
                    <Image
                      src={isHovered ? card.whiteIcon : card.blackIcon}
                      alt={card.alt}
                      width={28}
                      height={28}
                    />
                  </div>
                </div>

                <p
                  className={`mt-6 text-base font-semibold transition-all duration-300`}
                >
                  {card.title}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

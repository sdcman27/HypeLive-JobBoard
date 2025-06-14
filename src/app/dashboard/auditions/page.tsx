'use client';
import Image from "next/image";
import React, { JSX, useState } from "react";

export default function Auditions() {
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState("Event");
  const [title, setTitle] = useState("");

  const tabContent: Record<string, JSX.Element> = {
    "Event": (
      <div className="space-y-3 text-sm text-[#232428]">
        <p>
          <strong>Thursday, April 17</strong> &nbsp; 11:30 pm – 12:30am &nbsp; <strong>Friday, April 18</strong><br />
          <span className="text-xs text-gray-500">Time zone • Does not repeat</span>
        </p>
        <p>👥 Add Guests</p>
        <p>🎥 Add Google Meet Video Conferencing</p>
        <p>📍 Add Location</p>
        <p>📝 Add description or a google drive attachment</p>
        <p>📅 XYZ<br /><span className="text-xs text-gray-500">Busy – Default visibility – Notify 10 minute before</span></p>
      </div>
    ),
    "Out of office": (
      <div className="text-sm text-[#232428] space-y-3">
        <p>🚫 Block calendar and decline new and existing meetings during this time.</p>
        <p>📅 Thursday, April 17 – All day</p>
        <p>🔁 Does not repeat</p>
        <p>🔕 Auto-decline meetings</p>
        <p>📨 Message: I&apos;m currently out of the office.</p>
      </div>
    ),
    "Task": (
      <div className="text-sm text-[#232428] space-y-3">
        <p>✅ Task name: {title || "New Task"}</p>
        <p>📅 Due: Friday, April 18</p>
        <p>📝 Notes: Add task details here.</p>
      </div>
    ),
    "Appointment schedule": (
      <div className="text-sm text-[#232428] space-y-3">
        <p>📆 Create booking page for appointment scheduling</p>
        <p>🕐 Available: 10:00 am – 4:00 pm</p>
        <p>🔁 Repeats weekly on weekdays</p>
        <p>📎 Add intake form or attachments</p>
      </div>
    ),
  };

  return (
    <>
      <div className="flex flex-wrap justify-center sm:mt-12 mt-6 px-6 py-8 gap-8 bg-[#232428] h-full rounded-xl">
        {cards.map((card, index) => (
          <div
            key={index}
            className="text-black w-[340px] h-[270px] rounded-xl overflow-hidden shadow-lg cursor-pointer"
            onClick={() => {
              if (card.title === "Create an Audition") {
                setShowModal(true);
              } else {
                window.location.href = card.path;
              }
            }}
          >
            <Image src={card?.imageUrl} alt="user" width={280} height={140} className="h-[160px] w-full object-cover bg-primary" />
            <div className="pb-6 px-4 bg-golden pt-4 flex justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <p className="text-sm !font-normal mt-1 w-[200px]">{card?.desc}</p>
              </div>
              <Image src={"/svg/right-arrow.svg"} alt="right-arrow" width={28} height={28} />
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-xl w-[90%] max-w-xl p-6 relative">
            <button onClick={() => setShowModal(false)} className="absolute right-4 top-4 text-xl font-bold text-black">&times;</button>
            <h2 className="text-lg font-semibold text-[#232428]">Create An Audition</h2>

            <input
              type="text"
              placeholder="Add title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-4 w-full border-b outline-none pb-2 text-[#232428] placeholder-gray-500"
            />

            <div className="mt-4 flex gap-2 flex-wrap">
              {["Event", "Out of office", "Task", "Appointment schedule"].map((tab) => (
                <button
                  key={tab}
                  className={`px-4 py-1 rounded-full border text-sm font-medium transition ${
                    activeTab === tab
                      ? 'bg-[#F3C623] text-black border-transparent'
                      : 'bg-white text-[#232428] border-gray-300'
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-4">
              {tabContent[activeTab]}
            </div>

            <div className="flex justify-end mt-6">
              <button
                className="bg-[#F3C623] text-black px-6 py-2 rounded-md font-medium"
                onClick={() => {
                  console.log("Saved Audition:", { title, activeTab });
                  setShowModal(false);
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const cards = [
  {
    title: "Create an Audition",
    imageUrl: "/png/create.png",
    blackLogo: "/svg/create-black.svg",
    yellowLogo: "/svg/create-yellow.svg",
    path: "/dashboard/auditions/create-audition",
    desc: "Quickly post a new audition and set parameters."
  },
  {
    title: "List of Pending Auditions",
    imageUrl: "/png/pending.png",
    blackLogo: "/svg/pending-black.svg",
    yellowLogo: "/svg/pending-yellow.svg",
    path: "/dashboard/auditions/pending-auditions",
    desc: "View and manage all auditions awaiting review."
  },
  {
    title: "Past Auditions",
    imageUrl: "/png/past.png",
    blackLogo: "/svg/past-black.svg",
    yellowLogo: "/svg/past-yellow.svg",
    path: "/dashboard/auditions/past-auditions",
    desc: "Access previously completed auditions."
  },
];

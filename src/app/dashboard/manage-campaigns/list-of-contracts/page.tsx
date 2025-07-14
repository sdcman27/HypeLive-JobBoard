"use client";

import JobCard from "@/components/job-card/JobCard";

const jobs = [
  {
    title: "Dancer for Google Commercial",
    company: "UX Designer, Google Pay",
    location: "Shanghai China",
    views: 240,
    type: "Full-time",
    applied: 5,
    term: "Contract",
    salary: "$30,000",
    logo: "/png/google.png",
  },
  {
    title: "Dancer for Google Commercial",
    company: "UX Designer, Google Pay",
    location: "Shanghai China",
    views: 240,
    type: "Full-time",
    applied: 5,
    term: "Contract",
    salary: "$30,000",
    logo: "/png/google.png",
  },
  {
    title: "Dancer for Google Commercial",
    company: "UX Designer, Google Pay",
    location: "Shanghai China",
    views: 240,
    type: "Full-time",
    applied: 5,
    term: "Contract",
    salary: "$30,000",
    logo: "/png/google.png",
  },
];

export default function ListOfContracts() {
  return (
    <>
      <h2 className="text-lg md:text-2xl font-bold text-white mb-4">
        Posted Jobs
      </h2>

      <div className="min-h-screen bg-[#232428] px-6 py-10 rounded-2xl">
        <div className="space-y-6 max-w-5xl mx-auto">
          {jobs.map((job, idx) => (
            <JobCard key={idx} {...job} />
          ))}
        </div>
      </div>
    </>
  );
}

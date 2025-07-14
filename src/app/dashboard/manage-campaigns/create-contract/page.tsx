"use client";

import { RightArrow } from "@/assets/svgs";
import CustomButton from "@/components/custom-button/custom-button";
import Image from "next/image";

const contractPositionDetails = [
  { label: "Job Role", value: "Dancer" },
  { label: "Job Level", value: "Manager Level" },
  { label: "Expected Work Hours Per Week", value: "30 Hours" },
  { label: "Supervisor", value: "Bagus Fikri" },
  { label: "Employment Type", value: "Contract" },
  { label: "Department", value: "Project Manager" },
];

const workingScopeItems = [
  "Develop and test new IT solutions, products, an services through creative experimentation and prototyping.",
  "Work closely with cross-functional teams providing technical expertise and insights.",
  "Conduct in-depth research to identify emerging technologies, market trends, and potential opportunities.",
];

const compensationTop = [
  { label: "Payment Type", value: "Monthly Salary" },
  { label: "Amount of Full Contract", value: "$8.000/Month" },
];

const compensationBottom = [
  { label: "First Payment Amount", value: "$2,000" },
  { label: "Second Payment Amount", value: "$2,000" },
  { label: "Last Payment Amount", value: "$2,000" },
];

const contractDetails = [
  { label: "Contract ID", value: "#C79291020" },
  { label: "Contractor Country Tax Of Residence", value: "Indonesia" },
  { label: "End Date", value: "11 December 2023" },
];

export default function CreateContract() {
  const handleEditClick = () => {
    console.log("Edit clicked!");
  };

  return (
    <main className="mt-4">
      <h1 className="text-lg font-semibold mb-4">Create Contract</h1>
      <section className="bg-[#232428] p-4 rounded-xl">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4 sm:gap-0 relative">
            {/* LEFT + CENTER grouped together */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 gap-4 w-full">
              {/* Profile Info */}
              <div className="flex items-center gap-4">
                <Image
                  src="/dummy-user.avif"
                  alt="Jason Price"
                  width={56}
                  height={56}
                  className="w-14 h-14 rounded-full"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <h2 className="text-lg font-semibold text-white">
                      Jason Price
                    </h2>
                    <RightArrow />
                  </div>
                  <span className="text-xs font-medium text-white bg-[#07D200] px-2 py-0.5 rounded-full inline-block mt-1">
                    ● Active
                  </span>
                </div>
              </div>

              {/* Meta Info */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 text-sm border-t sm:border-t-0 sm:border-l border-[#656568] pt-4 sm:pt-0 sm:pl-6">
                <div>
                  <div className="text-sm font-medium text-white">
                    Last Clocked In
                  </div>
                  <div className="text-gray-400 text-sm">A few seconds ago</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-white">
                    Last Messaged
                  </div>
                  <div className="text-gray-400 text-sm">2 days ago</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-white">
                    Employee ID
                  </div>
                  <div className="text-gray-400 text-sm">#EMP07</div>
                </div>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-4 sm:mt-0 mt-4">
              <button className="p-2 border border-[#656568] rounded-lg w-12 h-12 flex items-center justify-center">
                📄
              </button>
              <button className="bg-[#FFD24C] hover:bg-[#ffcb25] text-black px-4 py-3 rounded-lg font-semibold flex flex-row items-center whitespace-nowrap gap-2 min-w-[140px]">
                <Image
                  src="/svg/mail-black.svg"
                  alt="mail"
                  width={16}
                  height={16}
                />
                <span>Send Email</span>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Contract Duration */}
            <div>
              <div className="bg-[#2C2D31] p-5 rounded-xl h-fit">
                <div className="flex justify-between items-baseline mb-4">
                  <h3 className="text-lg font-semibold mb-4 tracking-wider">
                    Contract Duration
                  </h3>
                  <CustomButton label="Save" onClick={handleEditClick} />
                </div>
                <div className="sm:flex align items-center gap-8 text-sm mt-4">
                  <div>
                    <div className="text-white/70">Contract Start</div>
                    <div className="font-semibold text-primary">
                      17 September 2023
                    </div>
                  </div>
                  <div className="flex items-center justify-between">→</div>
                  <div>
                    <div className="text-white/70">Contract End</div>
                    <div className="font-semibold text-primary">
                      17 September 2024
                    </div>
                  </div>
                </div>
              </div>

              {/* Contract Position Details */}
              <div className="bg-[#2C2D31] p-5 rounded-xl mt-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">
                    Contract Position Details
                  </h3>
                  <CustomButton label="Save" onClick={handleEditClick} />
                </div>
                <div className="grid grid-cols-2 text-sm text-gray-300 gap-y-3">
                  {contractPositionDetails.map((item, index) => (
                    <div
                      key={index}
                      className={`pr-4 ${
                        index < 4 ? "border-b border-white/10 pb-3" : ""
                      }`}
                    >
                      <div className="text-white/70">{item.label}</div>{" "}
                      <div className="font-semibold text-primary mt-1">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Working Scope */}
            <div className="bg-[#2C2D31] p-5 rounded-xl max-h-[670px] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Working Scope</h3>
                <CustomButton label="Save" onClick={handleEditClick} />
              </div>
              <div className="space-y-4 text-base text-white">
                {workingScopeItems.map((text, index) => (
                  <div
                    key={index}
                    className="p-3 border border-[#656568] rounded-lg"
                  >
                    {text}
                  </div>
                ))}
              </div>
            </div>

            {/* Compensation & Benefits */}
            <div className="bg-[#2C2D31] p-5 rounded-xl">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">
                  Compensation & Benefits
                </h3>
                <CustomButton label="Save" onClick={handleEditClick} />
              </div>

              {/* Top: 2 items */}
              <div className="grid grid-cols-2 gap-y-4 text-sm text-gray-300 border-b border-white/10 pb-4 mb-4">
                {compensationTop.map((item, index) => (
                  <div key={index} className="pr-4">
                    <div className="text-white/70">{item.label}</div>
                    <div className="font-semibold text-primary mt-1">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom: 3 items */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm text-gray-300">
                {compensationBottom.map((item, index) => (
                  <div key={index} className="pr-4">
                    <div className="text-white/70 whitespace-nowrap">
                      {item.label}
                    </div>
                    <div className="font-semibold text-primary mt-1">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contract Details */}
            <div className="bg-[#2C2D31] p-5 rounded-xl">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Contract Details</h3>
                <CustomButton label="Save" onClick={handleEditClick} />
              </div>
              <div className="grid grid-cols-2 text-sm text-gray-300 gap-y-3">
                {contractDetails.map((item, index) => (
                  <div
                    key={index}
                    className={`pr-4 ${
                      index < 2 ? "border-b border-white/10 pb-3" : ""
                    }`}
                  >
                    <div className="text-white/70">{item.label}</div>{" "}
                    <div className="font-semibold text-primary mt-1">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

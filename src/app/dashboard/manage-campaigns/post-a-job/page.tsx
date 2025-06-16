"use client"
import { IJobResponse } from "@/types/ICampaigns";
import Image from "next/image";
import React from "react";

export default function JobPost() {
    const [jobResponse, setJobResponse] = React.useState<IJobResponse | null>(null);

    React.useEffect(() => {
        const savedResponseString = sessionStorage.getItem('jobResponse');
        if (savedResponseString) {
            try {
                const parsedResponse: IJobResponse = JSON.parse(savedResponseString);
                setJobResponse(parsedResponse);
                console.log('📦 Retrieved Job Response=======>>>>>>>:', parsedResponse);
            } catch (error) {
                console.error('❌ Failed to parse saved response:', error);
            }
        }
    }, []);
    return (
        <main>
            <div className="bg-[#232428] rounded-xl text-white py-4 px-6 mt-4">
                <h1 className="text-center font-semibold text-xl mt-6 mb-4">Post&nbsp; Job</h1>
                <div className="border border-[#4f5053] p-6 rounded-xl">
                    <div className="border-b border-[#4f5053]">
                        <h3 className="mb-3 flex justify-between">
                            <span>Job Description</span>
                            <Image src={"/svg/pencil.svg"} alt="pencil" width={32} height={32} />
                        </h3>
                        <p className="text-[#b6b6b8] pb-3">Lorem ipsum Lorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsum
                            Lorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsum
                            Lorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsum</p>
                    </div>
                    <div className="border-b border-[#4f5053] mt-6">
                        <h3 className="mb-3 flex justify-between">
                            <span>Skills and Requirements</span>
                            <Image src={"/svg/pencil.svg"} alt="pencil" width={32} height={32} />
                        </h3>
                        <p className="text-[#b6b6b8] pb-3">UI/UX Design</p>
                    </div>
                    <div className="border-b border-[#4f5053] mt-6">
                        <h3 className="mb-3 flex justify-between">
                            <span>Your Role</span>
                            <Image src={"/svg/pencil.svg"} alt="pencil" width={32} height={32} />
                        </h3>
                        <p className="text-[#b6b6b8] pb-3 space-x-6">
                            <span className="sm:inline block">Figma</span>
                            <span className="sm:inline block">Web Design</span>
                            <span className="sm:inline block">Graphic Design</span>
                            <span className="sm:inline block">Wireframing</span>
                            <span className="sm:inline block">User Flow</span>
                        </p>
                    </div>
                    <div className="border-b border-[#4f5053] mt-6">
                        <h3 className="mb-3 flex justify-between">
                            <span>Duration</span>
                            <Image src={"/svg/pencil.svg"} alt="pencil" width={32} height={32} />
                        </h3>
                        <p className="text-[#b6b6b8] pb-3">Medium, 1 to 3 months, Expert level</p>
                    </div>
                    <div className="border-b border-[#4f5053] mt-6">
                        <h3 className="mb-3 flex justify-between">
                            <span>Benefits and Pay</span>
                            <Image src={"/svg/pencil.svg"} alt="pencil" width={32} height={32} />
                        </h3>
                        <p className="text-primary mb-3">$ 100.00</p>
                        {jobResponse?.budgetType === "hourly" &&
                            <p className="text-[#b6b6b8] pb-3">From: {Number(jobResponse?.minHourlyRate) > 0 ? jobResponse?.minHourlyRate : "N/A"} To: {Number(jobResponse?.maxHourlyRate) > 0 ? jobResponse?.maxHourlyRate : "N/A"}</p>
                        }
                    </div>
                    <div className="border-b border-[#4f5053] mt-6">
                        <h3 className="mb-3 flex justify-between">
                            <span>Minimum Followers</span>
                            <Image src={"/svg/pencil.svg"} alt="pencil" width={32} height={32} />
                        </h3>
                        <p className="text-[#b6b6b8] pb-3">Narrow down your candidates</p>
                    </div>
                    <div className="border-b border-[#4f5053] mt-6">
                        <h3 className="mb-3 flex justify-between">
                            <span>Location</span>
                            <Image src={"/svg/pencil.svg"} alt="pencil" width={32} height={32} />
                        </h3>
                        <p className="text-[#b6b6b8] pb-3">Hours per week, hire date, and more</p>
                    </div>
                    <div className="mt-6 text-right">
                        <button className="bg-golden text-black py-2 w-28 rounded-md font-semibold">Post</button>
                    </div>
                </div>
            </div>
        </main>
    )
}
"use client"
import CustomInput from "@/components/custom-input/custom-input";
import Image from "next/image";
import React from "react";

export default function PostJob() {
    const [jobType, setJobType] = React.useState('new')
    const [project, setProject] = React.useState('')
    const [steps, setSteps] = React.useState('')
    const [rateBudget, setRateBudget] = React.useState('')
    return (
        <main className="mt-6 h-[90%]">
            <h1 className="font-semibold text-lg mb-2">Post A Job</h1>
            {!steps &&
                <>
                    <div className="bg-[#232428] rounded-xl text-white p-4 h-full">
                        <div className="max-w-5xl mx-auto h-[90%] flex flex-col justify-between w-full">
                            <div className="w-full">
                                <h2 className="text-2xl font-semibold text-center my-8">
                                    How can we help you get started ?
                                </h2>
                                <div className="flex justify-between mt-4 cursor-pointer" onClick={() => setJobType("new")}>
                                    <h3 className="font-semibold">I want to create a new job post</h3>
                                    <Image src="/svg/white-arrow.svg" alt="arrow" width={16} height={16} />
                                </div>
                                {jobType === "new" &&
                                    <div className="grid md:grid-cols-2 gap-6 mt-4">
                                        {jobPostArray?.map((jobPost) => {
                                            return (
                                                <div key={jobPost?.id} className="bg-[#2C2D31] cursor-pointer p-4 rounded-xl grid grid-cols-[6fr_1fr] justify-between gap-4 items-center" onClick={() => setProject(jobPost?.title)}>
                                                    <div>
                                                        <h4 className="text-primary">{jobPost?.title}</h4>
                                                        <p>{jobPost?.desc}</p>
                                                    </div>
                                                    <span className={`block rounded-full w-4 h-4 p-[3px] border border-[#E1C258] ml-auto ${project === jobPost?.title ? "bg-primary" : ""}`}></span>
                                                </div>
                                            )
                                        })}
                                    </div>
                                }
                                <div className="flex justify-between mt-4 cursor-pointer" onClick={() => setJobType("rework")}>
                                    <h3 className="font-semibold">I want to rework a previous job post</h3>
                                    <Image src="/svg/white-arrow.svg" alt="arrow" width={16} height={16} />
                                </div>
                            </div>
                            {/* Bottom Buttons */}
                            <div className="flex justify-end mt-20 gap-4 items-end">
                                <button className="text-white h-fit px-6 py-2">Cancel</button>
                                <button className="bg-[#F5C94C] text-black font-medium px-6 py-2 rounded-md h-fit cursor-pointer" onClick={() => setSteps('details')}>Continue</button>
                            </div>
                        </div>
                    </div>
                </>
            }
            {steps === 'details' &&
                <div className="bg-[#232428] rounded-xl text-white p-4 h-full">
                    <div className="my-12 relative h-[90%] px-6">
                        <h2 className="text-center font-semibold text-lg mb-6">Add any details you have to start with in a <br />
                            sentence or two.</h2>
                        <div className="w-[80%] mx-auto">
                            <CustomInput placeholder="E.g I need someone to help me build a shopify website..." secondary />
                        </div>
                        <div className="flex justify-end mt-20 gap-4 items-end absolute bottom-4 right-4">
                            <button className="text-white h-fit px-6 py-2 cursor-pointer" onClick={() => setSteps('')}>Cancel</button>
                            <button className="bg-[#F5C94C] text-black font-medium px-6 py-2 rounded-md h-fit cursor-pointer" onClick={() => setSteps('budget')}>Continue</button>
                        </div>
                    </div>
                </div>
            }
            {steps === 'budget' &&
                <div className="bg-[#232428] rounded-xl text-white p-4 h-full">
                    <div className="my-12 relative h-[90%] px-6 max-w-5xl mx-auto">
                        <h2 className="text-center font-semibold text-xl mb-8">Tell us about your budget.</h2>
                        <div className="grid grid-cols-2 gap-6">
                            <div className={`bg-[#2C2D31] h-20 cursor-pointer p-4 rounded-xl grid grid-cols-[6fr_1fr] justify-between gap-4 items-center ${rateBudget === "hourly" ? "border-primary" : ""}`} onClick={() => setRateBudget('hourly')}>
                                <p className="text-primary">Hourly Rate</p>
                                <span className={`block rounded-full w-4 h-4 p-[3px] border border-[#E1C258] ml-auto ${rateBudget === "hourly" ? "bg-primary" : ""}`}></span>
                            </div>
                            <div className={`bg-[#2C2D31] h-20 cursor-pointer p-4 rounded-xl grid grid-cols-[6fr_1fr] justify-between gap-4 items-center ${rateBudget === "fixed" ? "border-primary" : ""}`} onClick={() => setRateBudget('fixed')}>
                                <p className="text-primary">Fixed Rate</p>
                                <span className={`block rounded-full w-4 h-4 p-[3px] border ml-auto ${rateBudget === "fixed" ? "bg-primary border-primary" : "border-[#E1C258]"}`}></span>
                            </div>
                        </div>
                        {rateBudget === "fixed" &&
                            <>
                                <p className="text-sm mt-4 mb-8">Set a price for the project and pay at the end. or you can divide the project into milestones and pay as each milestone is completed.</p>
                                <h3 className="font-semibold text-primary">What us the best cost estimate for your project ?</h3>
                                <p className="text-sm">You can negotiate this cost and create milestones when you chat with your freelancer.</p>
                                <input type="number" className="p-2 bg-[#2C2D31] focus:outline-none rounded-lg px-2 mt-6 mb-4 text-primary" placeholder="Budget" />
                                <div className="cursor-pointer text-primary">Not ready to set a budget ?</div>
                            </>
                        }
                        {rateBudget === "hourly" &&
                            <>
                                <div className="flex flex-wrap gap-12 sm:mt-8 mt-4">
                                    <div>
                                        <span className="mr-2">From</span>
                                        <input type="number" className="p-2 bg-[#2C2D31] focus:outline-none rounded-lg px-2 mt-2 mb-4 text-primary" placeholder="Price" />
                                        <span className="ml-4">/hr</span>
                                    </div>
                                    <div>
                                        <span className="mr-2">To</span>
                                        <input type="number" className="p-2 bg-[#2C2D31] focus:outline-none rounded-lg px-2 mt-2 mb-4 text-primary" placeholder="Price" />
                                        <span className="ml-4">/hr</span>
                                    </div>
                                </div>
                                <p className="mt-2">This is the average rate for similar precious.</p>
                            </>
                        }
                        <div className="flex justify-end mt-20 gap-4 items-end absolute bottom-4 right-4">
                            <button className="text-white h-fit px-6 py-2 cursor-pointer" onClick={() => setSteps('details')}>Cancel</button>
                            <button className="bg-[#F5C94C] text-black font-medium px-6 py-2 rounded-md h-fit cursor-pointer" onClick={() => setSteps('review')}>Continue</button>
                        </div>
                    </div>
                </div>
            }
            {steps === "review" &&
                <div className="bg-[#232428] rounded-xl text-white py-4 px-6 h-[110%]">
                    <h2 className="text-center font-semibold text-xl mt-6 mb-4">Congrats, your job is ready to review!</h2>
                    <div className="border border-[#4f5053] p-6 rounded-xl">
                        <div className="border-b border-[#4f5053]">
                            <h3 className="mb-3 flex justify-between">
                                <span>Expert figma designer needed for innovative projects</span>
                                <Image src={"/svg/pencil.svg"} alt="pencil" width={32} height={32} />
                            </h3>
                            <p className="text-[#b6b6b8] pb-3">Lorem ipsum Lorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsum
                                Lorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsum
                                Lorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsum</p>
                        </div>
                        <div className="border-b border-[#4f5053] mt-6">
                            <h3 className="mb-3 flex justify-between">
                                <span>Category</span>
                                <Image src={"/svg/pencil.svg"} alt="pencil" width={32} height={32} />
                            </h3>
                            <p className="text-[#b6b6b8] pb-3">UI/UX Design</p>
                        </div>
                        <div className="border-b border-[#4f5053] mt-6">
                            <h3 className="mb-3 flex justify-between">
                                <span>Skills</span>
                                <Image src={"/svg/pencil.svg"} alt="pencil" width={32} height={32} />
                            </h3>
                            <p className="text-[#b6b6b8] pb-3 space-x-6">
                                <span>Figma</span>
                                <span>Web Design</span>
                                <span>Graphic Design</span>
                                <span>Wireframing</span>
                                <span>User Flow</span>
                            </p>
                        </div>
                        <div className="border-b border-[#4f5053] mt-6">
                            <h3 className="mb-3 flex justify-between">
                                <span>Scope</span>
                                <Image src={"/svg/pencil.svg"} alt="pencil" width={32} height={32} />
                            </h3>
                            <p className="text-[#b6b6b8] pb-3">Medium, 1 to 3 months, Expert level</p>
                        </div>
                        <div className="border-b border-[#4f5053] mt-6">
                            <h3 className="mb-3 flex justify-between">
                                <span>Budget</span>
                                <Image src={"/svg/pencil.svg"} alt="pencil" width={32} height={32} />
                            </h3>
                            <p className="text-[#b6b6b8] pb-3">$ 100.00</p>
                        </div>
                        <div className="border-b border-[#4f5053] mt-6">
                            <h3 className="mb-3 flex justify-between">
                                <span>Screening Questions (Optional)</span>
                                <Image src={"/svg/pencil.svg"} alt="pencil" width={32} height={32} />
                            </h3>
                            <p className="text-[#b6b6b8] pb-3">Narrow down your candidates</p>
                        </div>
                        <div className="border-b border-[#4f5053] mt-6">
                            <h3 className="mb-3 flex justify-between">
                                <span>Advances Preferences (Optional)</span>
                                <Image src={"/svg/pencil.svg"} alt="pencil" width={32} height={32} />
                            </h3>
                            <p className="text-[#b6b6b8] pb-3">Hours per week, hire date, and more</p>
                        </div>
                        <div className="mt-6 text-right">
                            <button className="bg-primary text-black py-2 px-3 rounded-md font-semibold">Next Finalize Job Post</button>
                        </div>
                    </div>
                </div>
            }
        </main>
    )
}
const jobPostArray = [
    {
        id: 1,
        title: "Long term project",
        desc: "More than thirdly hours a week and/or will be longer then three months."
    },
    {
        id: 2,
        title: "Short term project",
        desc: "Less than thirty hours a week and/or will be shorter than three months"
    },
]
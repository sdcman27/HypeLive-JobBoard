"use client"
import CustomInput from "@/components/custom-input/custom-input";
import { ICreateJobPayload } from "@/lib/api/campaignsAction";
import { useCreateJob } from "@/lib/hooks/useCampaigns";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

export default function PostJob() {
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [jobType, setJobType] = React.useState('new')
    const [project, setProject] = React.useState('')
    const [steps, setSteps] = React.useState('')
    const [rateBudget, setRateBudget] = React.useState('')
    const [title, setTitle] = React.useState('')
    const [minimumHourlyRate, setMinimumHourlyRate] = React.useState<string>('')
    const [maximumHourlyRate, setMaximumHourlyRate] = React.useState<string>('')
    const router = useRouter()

    const { mutate: createJob } = useCreateJob();

    const handleBudget = (event: string) => {
        console.log('💸 Budget selected:', event);
        setRateBudget(event);
        // handleSubmit(event);
    };

    const handleSubmit = () => {
        setIsSubmitting(true);
        const payload: ICreateJobPayload = {
            title,
            summary: '',
            jobDuration: project || '',
            budgetType: rateBudget || 'hourly',
            maxHourlyRate: Number(maximumHourlyRate),
            minHourlyRate: Number(minimumHourlyRate),

        };

        console.log('🚀 Submitting payload:', payload);
        createJob(payload, {
            onSuccess: (res) => {
                console.log('✅ API Success:', res);
                sessionStorage.setItem('jobResponse', JSON.stringify(res));
                // setSteps('review')
                router.push("/dashboard/manage-campaigns/post-a-job/job-overview")
            },
            onError: (err) => {
                console.error('❌ API Error:', err);
            }
        });
    };
    const savedResponseString = sessionStorage.getItem('jobResponse');
    if (savedResponseString) {
        const savedResponse = JSON.parse(savedResponseString);
        console.log('📦 Retrieved Job Response from sessionStorage:', savedResponse);

        // Example condition:
        if (savedResponse.status === 'success') {
            console.log('✅ Job was successfully created!');
        } else {
            console.log('⚠️ Job creation might have issues.');
        }
    }


    console.log(project, title, rateBudget, "allDetails")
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
                                                <div key={jobPost?.id} className="bg-[#2C2D31] cursor-pointer p-4 rounded-xl grid grid-cols-[6fr_1fr] justify-between gap-4 items-center" onClick={() => setProject(jobPost?.key)}>
                                                    <div>
                                                        <h4 className="text-primary">{jobPost?.title}</h4>
                                                        <p>{jobPost?.desc}</p>
                                                    </div>
                                                    <span className={`block rounded-full w-4 h-4 p-[3px] border border-[#E1C258] ml-auto ${project === jobPost?.key ? "bg-primary" : ""}`}></span>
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
                    <div className="my-12 relative h-[90%] sm:px-6 px-2">
                        <h2 className="text-center font-semibold text-lg mb-6">Add any details you have to start with in a <br />
                            sentence or two.</h2>
                        <div className="w-[80%] mx-auto">
                            <CustomInput onChange={(e) => setTitle(e.target.value)} placeholder="E.g I need someone to help me build a shopify website..." secondary />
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
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className={`bg-[#2C2D31] h-20 cursor-pointer p-4 rounded-xl grid grid-cols-[6fr_1fr] justify-between gap-4 items-center ${rateBudget === "hourly" ? "border-primary" : ""}`} onClick={() => setRateBudget('hourly')}>
                                <p className="text-primary">Hourly Rate</p>
                                <span className={`block rounded-full w-4 h-4 p-[3px] border border-[#E1C258] ml-auto ${rateBudget === "hourly" ? "bg-primary" : ""}`}></span>
                            </div>
                            <div className={`bg-[#2C2D31] h-20 cursor-pointer p-4 rounded-xl grid grid-cols-[6fr_1fr] justify-between gap-4 items-center ${rateBudget === "fixed" ? "border-primary" : ""}`} onClick={() => handleBudget('fixed')}>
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
                                <div className="flex flex-wrap sm:gap-12 gap-2 sm:mt-8 mt-4">
                                    <div>
                                        <span className="mr-2">From</span>
                                        <input type="number" className="p-2 bg-[#2C2D31] focus:outline-none rounded-lg px-2 mt-2 mb-4 text-primary w-[140px]" placeholder="Price" onChange={(e) => setMinimumHourlyRate(e.target.value)} />
                                        <span className="ml-4">/hr</span>
                                    </div>
                                    <div>
                                        <span className="mr-2">To</span>
                                        <input type="number" className="p-2 bg-[#2C2D31] focus:outline-none rounded-lg px-2 mt-2 mb-4 text-primary w-[140px]" placeholder="Price" onChange={(e) => setMaximumHourlyRate(e.target.value)} />
                                        <span className="ml-4">/hr</span>
                                    </div>
                                </div>
                                <p className="mt-2 mb-[75px]">This is the average rate for similar precious.</p>
                            </>
                        }
                        <div className="flex justify-end mt-20 gap-4 items-end absolute bottom-4 right-4">
                            <button className="text-white h-fit px-6 py-2 cursor-pointer" onClick={() => setSteps('details')}>Cancel</button>
                            <button
                                className={`bg-[#F5C94C] text-black font-medium px-6 py-2 rounded-md h-fit cursor-pointer flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-80' : ''
                                    }`}
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Processing
                                    </>
                                ) : (
                                    'Continue'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            }
            {/* {steps === "review" &&
                
            } */}
        </main>
    )
}
const jobPostArray = [
    {
        id: 1,
        key: "long_term",
        title: "Long term project",
        desc: "More than thirdly hours a week and/or will be longer then three months."
    },
    {
        id: 2,
        key: "short_term",
        title: "Short term project",
        desc: "Less than thirty hours a week and/or will be shorter than three months"
    },
]
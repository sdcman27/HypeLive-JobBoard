import Image from "next/image";

export default function CreateContract() {
    return (
        <main className="mt-4">
            <h1 className="text-lg font-semibold mb-4">Create Contract</h1>
            <section className="bg-[#232428] p-4 rounded-xl">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="sm:flex items-center justify-between mb-6 relative">
                        <div className="sm:flex items-center gap-4 sm:mb-0 mb-4">
                            <Image
                                src="/dummy-user.avif"
                                alt="Jason Price"
                                width={36}
                                height={36}
                                className="w-14 h-14 rounded-full"
                            />
                            <div>
                                <h2 className="text-lg font-semibold">Jason Price</h2>
                                <span className="text-xs text-green-400 bg-green-900 px-2 py-0.5 rounded-full">● Active</span>
                            </div>
                        </div>
                        <div className="sm:flex items-center gap-6 text-sm border-l border-[#656568] !pl-4">
                            <div>
                                <div className="text-[16px]">Last Clocked In</div>
                                <div className="text-gray-400">A few seconds ago</div>
                            </div>
                            <div>
                                <div className="text-[16px]">Last Messaged</div>
                                <div className="text-gray-400">2 days ago</div>
                            </div>
                            <div>
                                <div className="text-[16px]">Employee ID</div>
                                <div className="text-gray-400">#EMP07</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-6 text-sm sm:mt-0 mt-4">
                            <div className="flex items-center gap-2 sm:relative absolute top-2 right-1">
                                <button className="p-2 rounded-full border border-[#656568] w-10 h-10">❮</button>
                                <span>1 of 32</span>
                                <button className="p-2 rounded-full border border-[#656568] w-10 h-10">❯</button>
                            </div>
                            <button className="p-2 border border-[#656568] rounded-lg">📄</button>
                            <button className="bg-primary text-black px-4 py-3 rounded-lg font-medium flex gap-2 font-semibold"><Image src={"/svg/mail-black.svg"} alt="mail" width={16} height={16} /><span>Send Email</span></button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            {/* Contract Duration */}
                            <div className="bg-[#2C2D31] p-5 rounded-xl h-fit">
                                <div className="sm:flex justify-between">
                                    <h3 className="text-lg font-semibold mb-4 tracking-wider">Contract Duration</h3>
                                    <div className="flex gap-2">
                                        <button className="border border-[#656568] px-4 h-9 rounded-lg sm:text-[16px] text-sm">Terminate</button>
                                        <button className="bg-primary text-black px-4 h-9 rounded-lg sm:text-[16px] text-sm">Extend Contract</button>
                                    </div>
                                </div>
                                <div className="sm:flex justify-between text-sm mt-4">
                                    <div>
                                        <div className="text-gray-400">Contract Start</div>
                                        <div className="text-primary">17 September 2023</div>
                                    </div>
                                    <div className="flex items-center">→</div>
                                    <div>
                                        <div className="text-gray-400">Contract End</div>
                                        <div className="text-primary">17 September 2024</div>
                                    </div>
                                    <div className="text-gray-400">72 Days until expired</div>
                                </div>

                            </div>
                            {/* Contract Position Details */}

                            <div className="bg-[#2C2D31] p-5 rounded-xl mt-4">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-semibold">Contract Position Details</h3>
                                    <button className="border border-[#656568] px-3 py-1 rounded-lg text-sm">Edit</button>
                                </div>
                                <div className="grid grid-cols-2 text-sm text-gray-300 gap-y-3">
                                    <div>
                                        <div className="text-gray-400">Job Role</div>
                                        <div className="text-primary mt-1">Project Manager</div>
                                    </div>
                                    <div>
                                        <div className="text-gray-400">Job Level</div>
                                        <div className="text-primary mt-1">Manager Level</div>
                                    </div>
                                    <div>
                                        <div className="text-gray-400">Expected Work Hours Per Week</div>
                                        <div className="text-primary mt-1">30 Hours</div>
                                    </div>
                                    <div>
                                        <div className="text-gray-400">Supervisor</div>
                                        <div className="text-primary mt-1">Bagus Fikri</div>
                                    </div>
                                    <div>
                                        <div className="text-gray-400">Employment Status</div>
                                        <div className="text-primary mt-1">Fulltime</div>
                                    </div>
                                    <div>
                                        <div className="text-gray-400">Department</div>
                                        <div className="text-primary mt-1">Project Manager</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Working Scope */}
                        <div className="bg-[#2C2D31] p-5 rounded-xl">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold">Working Scope</h3>
                                <button className="border border-[#656568] px-3 py-1 text-sm rounded-lg">Edit</button>
                            </div>
                            <div className="space-y-4 text-sm text-gray-300">
                                <div className="p-3 border border-[#656568] rounded-lg">Develop and test new IT solutions, products, an services through creative experimentation and prototyping.</div>
                                <div className="p-3 border border-[#656568] rounded-lg">Work closely with cross-functional teams providing technical expertise and insights.</div>
                                <div className="p-3 border border-[#656568] rounded-lg">Conduct in-depth research to identify emerging technologies, market trends, and potential opportunities.</div>
                            </div>
                        </div>



                        {/* Compensation & Benefits */}
                        <div className="bg-[#2C2D31] p-5 rounded-xl">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold">Compensation & Benefits</h3>
                                <button className="border border-[#656568] px-3 py-1 rounded-lg text-sm">Edit</button>
                            </div>
                            <div className="grid grid-cols-2 text-sm text-gray-300 gap-y-3">
                                <div>
                                    <div className="text-gray-400">Payment Type</div>
                                    <div className="text-primary mt-1">Monthly Salary</div>
                                </div>
                                <div>
                                    <div className="text-gray-400">Basic Salary</div>
                                    <div className="text-primary mt-1">$8,000/Month</div>
                                </div>
                                <div>
                                    <div className="text-gray-400">First Payment Amount</div>
                                    <div className="text-primary mt-1">-</div>
                                </div>
                                <div>
                                    <div className="text-gray-400">Supervisor</div>
                                    <div className="text-primary mt-1">Bagus Fikri</div>
                                </div>
                            </div>
                        </div>

                        {/* Contract Details */}
                        <div className="bg-[#2C2D31] p-5 rounded-xl">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold">Contract Details</h3>
                                <button className="border border-[#656568] text-sm px-3 py-1 rounded-lg">Edit</button>
                            </div>
                            <div className="grid grid-cols-2 text-sm text-gray-300 gap-y-3">
                                <div>
                                    <div className="text-gray-400">Contract ID</div>
                                    <div className="text-primary mt-1">#C79291020</div>
                                </div>
                                <div>
                                    <div className="text-gray-400">Contractor Country Tax Of Residence</div>
                                    <div className="text-primary mt-1">Indonesia</div>
                                </div>
                                <div>
                                    <div className="text-gray-400">Effective Date Of Tax Residency</div>
                                    <div className="text-primary mt-1">11 December 2023</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
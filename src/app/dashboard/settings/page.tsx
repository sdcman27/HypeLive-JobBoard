"use client"
import BillingDashboard from "@/components/billing-dashboard/billing-dashboard";
import CoWorkerTable from "@/components/coworker-table/coworker-table";
import CustomInput from "@/components/custom-input/custom-input";
import SettingProfileCard from "@/components/setting-profile/setting-profile";
import React from "react";

export default function Settings() {
    const [activeTab, setActiveTab] = React.useState<number>(1)
    return (
        <div className="mt-4">
            <h1 className="text-xl">Settings</h1>
            <section className="bg-[#232428] p-6 mt-4 rounded-xl lg:flex gap-6">
                <SettingProfileCard />
                <div className="w-full bg-[#2C2D31] rounded-xl lg:mt-0 mt-6">
                    <div className="flex justify-between w-full px-6 border-b border-[#414245] font-semibold text-sm">
                        {tabsCollection?.map((tab) => {
                            return (

                                <div key={tab?.id} className={`tracking-wider py-5 cursor-pointer ${activeTab === tab?.id ? "border-b-2 border-[#E1C258]" : ""}`} onClick={() => setActiveTab(tab?.id)}>{tab?.tabName}</div>
                            )
                        })}
                    </div>
                    {activeTab === 1 &&
                        <div className="p-6 grid grid-cols-2 gap-6">
                            <CustomInput label="First Name" value={"Jason"} secondary readOnly />
                            <CustomInput label="Last Name" value={"Prince"} secondary readOnly />
                            <CustomInput type="number" label="Phone Number" value={77777777} readOnly secondary />
                            <CustomInput label="Email Address" value={"jason.prince@gmail.com"} readOnly secondary />
                            <div>
                                <label className="block mb-1.5" htmlFor="city">City</label>
                                <select name="city" id="city" className="h-[52px] !rounded-lg focus:outline-none capitalize w-full px-3 py-2 border-secondary">
                                    <option value="bridgeport">Bridgeport</option>
                                </select>
                            </div>
                            <div>
                                <label className="block mb-1.5" htmlFor="state">State</label>
                                <select name="state" id="state" className="h-[52px] !rounded-lg focus:outline-none capitalize w-full px-3 py-2 border-secondary">
                                    <option value="bridgeport">N/A</option>
                                </select>
                            </div>
                            <div>
                                <label className="block mb-1.5" htmlFor="postcode">Postcode</label>
                                <select name="postcode" id="postcode" className="h-[52px] !rounded-lg focus:outline-none capitalize w-full px-3 py-2 border-secondary">
                                    <option value="bridgeport">N/31005</option>
                                </select>
                            </div>
                            <div>
                                <label className="block mb-1.5" htmlFor="country">Country</label>
                                <select name="country" id="country" className="h-[52px] !rounded-lg focus:outline-none capitalize w-full px-3 py-2 border-secondary">
                                    <option value="country">United States</option>
                                </select>
                            </div>
                        </div>
                    }
                    {activeTab===2 &&
                        <BillingDashboard />
                    }
                    {activeTab === 3 &&
                        <CoWorkerTable />
                    }
                    {activeTab === 4 &&
                        <div className="py-4 px-6">
                            <h2 className="text-lg text-primary">Password</h2>
                            <div className="space-y-4 mt-6">
                                <CustomInput label="New Password*" placeholder="Jason" secondary />
                                <CustomInput label="Confirm Password*" placeholder="Jason" secondary />
                                <CustomInput label="Reset Password*" placeholder="Jason" secondary />
                            </div>
                            <div className="text-right mt-6">
                            <button className="bg-[#E1C258] text-black rounded-md max-w-48 py-2 w-full cursor-pointer">Save</button>
                            </div>
                        </div>
                    }
                </div>
            </section>
        </div>
    )
}
const tabsCollection = [
    {
        id: 1,
        tabName: "Account Info"
    },
    {
        id: 2,
        tabName: "Billing And Membership"
    },
    {
        id: 3,
        tabName: "Co-Worker Access"
    },
    {
        id: 4,
        tabName: "Password And Security"
    },
]
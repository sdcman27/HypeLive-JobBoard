"use client"
import CustomInput from "@/components/custom-input/custom-input"
import CustomTextArea from "@/components/custom-textarea/custom-textarea"
import { useHiredUserDetails } from "@/lib/hooks/useCampaigns"
import UserIcon from "@/app/assets/svg/user.svg"
import UserNameIcon from "@/app/assets/svg/username.svg"
import LocationIcon from "@/app/assets/svg/location.svg"
import FollowersIcon from "@/app/assets/svg/followers.svg"

import Image from "next/image"
import Link from "next/link"
interface profileProp {
    userId: string
}
export default function HireUserProfile({ userId }: profileProp) {
    const { data: userDetails, isLoading, error } = useHiredUserDetails(userId);

    console.log(userDetails, "userDetails")

    if (error) return <p className="text-red-500 mt-6">Failed to load user details.</p>;
    if (isLoading) return <p className="mt-6">Loading...</p>;
    return (
        <>
            <div className="sm:py-6 max-w-[1550px] bg-[#232428] p-4 rounded-xl mt-6">
                <div className="grid lg:grid-cols-[1fr_2.4fr] gap-12">
                    <div className="w-fit bg-[#2C2D31] rounded-xl max-w-[350px] w-full">
                        <div className="p-4 border-b border-[#414245]">
                            <div>
                                <Image src={userDetails?.avatar || "/dummy-user.avif"} alt={"user"} width={150} height={150} className="w-[150px] h-[150px] rounded-full object-cover mx-auto" />
                            </div>
                            <h3 className="font-semibold capitalize text-center mt-4 mb-2 text-primary sm:text-xl text-lg">{userDetails?.firstName || "N/A"} {userDetails?.lastName}</h3>
                            <p className="text-center text-sm">{userDetails?.category || "N/A"}</p>
                        </div>
                        <div className="p-4 space-y-4">
                            <Link href={userDetails?.twitter || "#"} target="_blank" className="flex items-center gap-4">
                                <Image src={"/svg/twitter.svg"} alt="twitter" width={36} height={36} className="p-[6px] border-2 rounded-lg border-[#414245]" /> <span>Twitter</span>
                            </Link>
                            <Link href={userDetails?.instagram || "#"} target="_blank" className="flex items-center gap-4">
                                <Image src={"/svg/instagram.svg"} alt="instagram" width={36} height={36} className="p-[6px] border-2 rounded-lg border-[#414245]" /> <span>Instagram</span>
                            </Link>
                            <Link href={userDetails?.linkedIn || "#"} target="_blank" className="flex items-center gap-4">
                                <Image src={"/svg/linkedin.svg"} alt="linkedin" width={36} height={36} className="p-[6px] border-2 rounded-lg border-[#414245]" /> <span>Linkedin</span>
                            </Link>
                            <Link href={userDetails?.spotify || "#"} target="_blank" className="flex items-center gap-4">
                                <Image src={"/svg/spotify.svg"} alt="spotify" width={36} height={36} className="p-[6px] border-2 rounded-lg border-[#414245]" /> <span>Spotify</span>
                            </Link>
                            <button className="border rounded-lg border-[#414245] w-full py-2 mt-4">Message</button>
                        </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-x-6 gap-y-8 h-fit bg-[#2C2D31] p-4 rounded-xl">
                        <CustomInput label="Full name" value={`${userDetails?.firstName} ${userDetails?.lastName}` || "N/A"} icon={UserIcon} alt="user" readOnly secondary />
                        <CustomInput label="Username" icon={UserNameIcon} value={userDetails?.username || "N/A"} alt="username" readOnly secondary />
                        <CustomInput label="Location" icon={LocationIcon} value={userDetails?.location || "N/A"} alt="location" readOnly secondary />
                        <CustomInput label="Birthdate" value={userDetails?.dob || "N/A"} secondary readOnly />
                        {/* <CustomInput label="Email Address" /> */}
                        {/* <CustomInput label="Gender" readOnly secondary /> */}
                        <CustomInput label="Contracts" value={userDetails?.contractsWithThisRecruiter || "N/A"} readOnly secondary />
                        <CustomInput label="Follower Count" alt="followers" value={userDetails?.followers || "N/A"} icon={FollowersIcon} readOnly secondary />
                    <CustomTextArea rows={4} label="Bio" readOnly value={userDetails?.bio || "N/A"} secondary />
                    <CustomTextArea rows={4} label="Notes" readOnly value={userDetails?.notesFromLatestCall || "N/A"} secondary />
                    </div>
                </div>
                
                <div className="my-8">
                    <Image src="/jpg/player.jpg" alt="player" width={1050} height={1050} priority className="w-full" />
                </div>
            </div>
        </>
    )
}
"use client"
import CustomInput from "@/components/custom-input/custom-input";
import { useTalentHubMyProfile } from "@/lib/hooks/useTalentSearch";
import Image from "next/image";
import Link from "next/link";

export default function Profile() {
    const { data, isLoading, isError } = useTalentHubMyProfile();

    if (isLoading) {
        return (
            <div className="p-4">
                Loding..!!
            </div>
        );
    }

    if (isError || !data) {
        return (
            <div className="mt-4 text-red-600">Something went wrong while fetching your profile. Please try again later.</div>
        );
    }
    console.log(data, "profile data")
    return (
        <div className="mt-4">
            <h1 className="text-xl font-semibold mb-4">My Profile</h1>

            <div className="bg-[#232428] rounded-2xl p-6 shadow-lg border border-[#2a2a2a]">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                    {/* Avatar */}
                    <div className="w-fit bg-[#2C2D31] rounded-xl max-w-[350px] w-full">
                        <div className="p-4 border-b border-[#414245]">
                            <div>
                                <Image src={data?.avatar || "/dummy-user.avif"} alt={data?.avatar || "user"} width={150} height={150} className="w-[150px] h-[150px] rounded-full object-cover mx-auto" />
                            </div>
                            <h3 className="font-semibold capitalize text-center mt-4 mb-2 text-primary sm:text-xl text-lg"> {data?.firstName || ""} {data?.lastName || ""} {!data?.firstName && !data?.lastName ? "N/A" :""}</h3>
                            <p className="text-center text-sm">{data?.category || "--"}</p>
                        </div>
                        <div className="p-4 space-y-4">
                            <Link href={data?.twitter ?? "#"} target="_blank" className="flex items-center gap-4">
                                <Image src={"/svg/twitter.svg"} alt="twitter" width={36} height={36} className="p-[6px] border-2 rounded-lg border-[#414245]" /> <span>Twitter</span>
                            </Link>
                            <Link href={data?.instagram ?? "#"} target="_blank" className="flex items-center gap-4">
                                <Image src={"/svg/instagram.svg"} alt="instagram" width={36} height={36} className="p-[6px] border-2 rounded-lg border-[#414245]" /> <span>Instagram</span>
                            </Link>
                            <Link href={data?.linkedin ?? "#"} target="_blank" className="flex items-center gap-4">
                                <Image src={"/svg/linkedin.svg"} alt="linkedin" width={36} height={36} className="p-[6px] border-2 rounded-lg border-[#414245]" /> <span>Linkedin</span>
                            </Link>
                            <Link href={data?.spotify ?? "#"} target="_blank" className="flex items-center gap-4">
                                <Image src={"/svg/spotify.svg"} alt="spotify" width={36} height={36} className="p-[6px] border-2 rounded-lg border-[#414245]" /> <span>Spotify</span>
                            </Link>
                            <button className="border rounded-lg border-[#414245] w-full py-2 mt-4">Message</button>
                        </div>
                    </div>

                    {/* Profile Info */}
                    <div className="relative w-full">
                        <div className="space-y-8">
                            <div className="grid lg:grid-cols-2 gap-4">
                                <CustomInput label="First Name" value={data?.firstName || "N/A"} readOnly secondary />
                                <CustomInput label="Last Name" value={data?.lastName || "N/A"} readOnly secondary />
                                <CustomInput label="Username" value={data?.username || "N/A"} readOnly secondary />
                                <CustomInput label="Gender" value={data?.gender || "N/A"} readOnly secondary />
                                <CustomInput label="Category" value={data?.category || "N/A"} readOnly secondary />
                                <CustomInput label="Followers Count" value={data?.followers || "N/A"} readOnly secondary />
                                <CustomInput label="Location" value={data?.location || "N/A"} readOnly secondary />
                                <CustomInput label="Bio" value={data?.bio || "N/A"} readOnly secondary />

                            </div>
                        </div>
                            <div className="flex justify-end mt-6">
                                
                                    <button className="bg-primary px-4 cursor-pointer py-1.5 rounded-md font-semibold text-black flex gap-2 items-center">
                                        <Image src={"/png/edit.png"} alt="edit" width={18} height={18} />
                                        <span>Edit</span>
                                    </button>
                               
                            </div>
                            <div className="mt-6">
                                
                            </div>
                    </div>
                </div>
            </div>

            {/* Settings Buttons */}
            <div className="mt-8 space-y-4">

            </div>
        </div>
    )
}
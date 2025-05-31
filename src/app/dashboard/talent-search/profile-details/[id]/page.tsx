"use client"
import CustomInput from "@/components/custom-input/custom-input";
import UserIcon from "@/app/assets/svg/user.svg"
import UserNameIcon from "@/app/assets/svg/username.svg"
import LocationIcon from "@/app/assets/svg/location.svg"
import FollowersIcon from "@/app/assets/svg/followers.svg"
import CustomTextArea from "@/components/custom-textarea/custom-textarea";
import Image from "next/image";
import { useTalentHubUserDetails } from "@/lib/hooks/useTalentSearch";
import UserCardSkeleton from "@/components/skeleton/user-card/user-card";
import React from "react";
import Link from "next/link";

type Params = Promise<{ id: string }>
export default function ProfileDetails({ params }: { params: Params }) {
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);
    const [userId, setUserId] = React.useState<string | null>(null);
    React.useEffect(() => {
        params
            .then(({ id }) => {
                if (id) {
                    setUserId(id);
                    console.log("User ID:", id);
                } else {
                    throw new Error("Invalid User ID");
                }
            })
            .catch((err) => {
                console.error("Error fetching params:", err);
                setError("Invalid user ID.");
            })
            .finally(() => setLoading(false));
    }, [params]);
    const { data, isLoading, isError } = useTalentHubUserDetails(userId as string);
    if (loading || isLoading) {
        return <UserCardSkeleton />;
    }
    if (error || isError) {
        return <div className="text-red-500 text-center py-6">User not found or an error occurred.</div>;
    }
    if (!data) {
        return <div className="text-gray-500 text-center py-6">No user data available.</div>;
    }
    console.log(data, "details")
    return (
        <>
        <div className="sm:py-6 max-w-[1550px] bg-[#232428] p-4 rounded-xl mt-6">
            <div className="md:flex gap-6">
                {/* left part */}
                <div className="w-fit bg-[#2C2D31] rounded-xl max-w-[350px] w-full">
                    <div className="p-4 border-b border-[#414245]">
                        <div>
                            <Image src={data?.avatar || "/dummy-user.avif"} alt={data?.username || "user"} width={150} height={150} className="w-[150px] h-[150px] rounded-full object-cover mx-auto" />
                        </div>
                        <h3 className="font-semibold capitalize text-center mt-4 mb-2 text-primary sm:text-xl text-lg">{data?.username || "--"}</h3>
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
                {/* right part */}
                <div className="w-full">
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-x-6 gap-y-8 h-fit sm:mt-0 mt-4">
                        <CustomInput label="Full Name" placeholder="Full name" value={data?.firstName ?? "--"} icon={UserIcon} alt="user" readOnly secondary />
                        <CustomInput label="Username" placeholder="Username" value={data?.username ?? "--"} icon={UserNameIcon} alt="username" readOnly secondary />
                        <CustomInput label="Location" placeholder="Location" value={data?.location ?? "--"} icon={LocationIcon} alt="location" readOnly secondary />
                        <CustomInput label="Birth Dae" placeholder="Birthdate" value={data?.dob ? data?.dob.split("T")[0] : "--"} readOnly secondary />
                        <CustomInput label="Email" placeholder="Email Address" readOnly secondary />
                        <CustomInput label="Gender" placeholder="Gender" readOnly value={data?.gender ?? "--"} secondary />
                        <CustomInput label="Contracts" placeholder="Contracts" value={data?.contractCount ?? "--"} readOnly secondary />
                        <CustomInput label="Follower Count" placeholder="Follower Count" value={data?.followerCount ?? "--"} alt="followers" icon={FollowersIcon} readOnly secondary />
                    </div>
                    <div className="my-8">
                        <CustomTextArea label="Notes" rows={4} readOnly value={data?.bio} secondary />
                    </div>
                </div>
            </div>

        </div>
            <div className="my-8">
                <Image src="/jpg/player.jpg" alt="player" width={1050} height={1050} priority className="w-full" />
                {/* <video src={data?.url ?? ""}></video> */}
            </div>
        </>
    )
}
"use client"
import CustomInput from "@/components/custom-input/custom-input";
import UserCardUi from "@/components/user-card-ui/userCard-ui";
import UserIcon from "@/app/assets/svg/user.svg"
import UserNameIcon from "@/app/assets/svg/username.svg"
import LocationIcon from "@/app/assets/svg/location.svg"
import FollowersIcon from "@/app/assets/svg/followers.svg"
import { InstagramIcon, LinkedInIcon, SpotifyIcon, TwitterIcon } from "@/app/assets/icons/icons";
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
        <div className="sm:py-6 max-w-[1550px]">
            <div className="grid lg:grid-cols-[1fr_2.4fr] gap-6">
                <div className="w-fit">
                    <UserCardUi profile imageUrl={data?.avatar || "/dummy-user.avif"} userName={data?.username || "--"} role={data?.category || "--"} alt={data?.username || "profile"} />
                    <div className="flex gap-6 justify-center mt-4">
                        <Link href={data?.twitter ?? "#"} target="_blank">
                            <TwitterIcon />
                        </Link>
                        <Link href={data?.instagram ?? "#"} target="_blank">
                            <InstagramIcon />
                        </Link>
                        <Link href={data?.linkedin ?? "#"} target="_blank">
                            <LinkedInIcon />
                        </Link>
                        <Link href={data?.spotify ?? "#"} target="_blank">
                            <SpotifyIcon />
                        </Link>
                    </div>
                </div>
                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-x-6 gap-y-8 h-fit">
                    <CustomInput placeholder="Full name" value={data?.firstName ?? "--"} icon={UserIcon} alt="user" readOnly secondary />
                    <CustomInput placeholder="Username" value={data?.username ?? "--"} icon={UserNameIcon} alt="username" readOnly secondary />
                    <CustomInput placeholder="Location" value={data?.location ?? "--"} icon={LocationIcon} alt="location" readOnly secondary />
                    <CustomInput placeholder="Birthdate" value={data?.dob ? data?.dob.split("T")[0] : "--"} readOnly secondary />
                    <CustomInput placeholder="Email Address" readOnly secondary />
                    <CustomInput placeholder="Gender" readOnly value={data?.gender ?? "--"} secondary />
                    <CustomInput placeholder="Contracts" value={data?.contractCount ?? "--"} readOnly secondary />
                    <CustomInput placeholder="Follower Count" value={data?.followerCount ?? "--"} alt="followers" icon={FollowersIcon} readOnly secondary />
                </div>
            </div>
            <div className="my-8">
                <CustomTextArea rows={4} readOnly value={data?.bio} secondary />
            </div>
            <div className="my-8">
                <Image src="/jpg/player.jpg" alt="player" width={1050} height={1050} priority className="w-full" />
                {/* <video src={data?.url ?? ""}></video> */}
            </div>
        </div>
    )
}
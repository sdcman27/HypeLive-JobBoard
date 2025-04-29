"use client"
// import { InstagramIcon, LinkedInIcon, SpotifyIcon, TwitterIcon } from "@/app/assets/icons/icons";
import CustomInput from "@/components/custom-input/custom-input";
import CustomTextArea from "@/components/custom-textarea/custom-textarea";
import UserCardUi from "@/components/user-card-ui/userCard-ui";
import { useAuditionsDetails } from "@/lib/hooks/useAuditions";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ViewAuditions() {
    const params = useParams();
    const auditionId = params?.id as string;
    const { data, isError, isLoading } = useAuditionsDetails(auditionId);
    if (isLoading) {
        return <div>Loading audition details...</div>;
    }
    if (isError || !data) {
        return <div>Something went wrong while fetching audition details. Please try again later.</div>;
    }
    console.log(data, "past user details data")
    return (
        <div className="sm:py-6 max-w-[1550px]">
            <div className="grid lg:grid-cols-[1fr_2.4fr] gap-12">
                <div className="w-fit">
                    <UserCardUi profile imageUrl={data?.audition?.talentAvatar || "/dummy-user.avif"} userName={data?.audition?.fullName || "--"} role={data?.audition?.categoryName || "--"} alt={data?.audition?.talentUsername || "user"} />
                    <div className="flex gap-6 justify-center mt-4">
                        <Link href={data?.audition?.twitter ?? "#"} target="_blank" className="flex items-center gap-4">
                            <Image src={"/svg/twitter.svg"} alt="twitter" width={36} height={36} className="p-[6px] border-2 rounded-lg border-[#414245]" /> <span>Twitter</span>
                        </Link>
                        <Link href={data?.audition?.instagram ?? "#"} target="_blank" className="flex items-center gap-4">
                            <Image src={"/svg/instagram.svg"} alt="instagram" width={36} height={36} className="p-[6px] border-2 rounded-lg border-[#414245]" /> <span>Instagram</span>
                        </Link>
                        <Link href={data?.audition?.linkedin ?? "#"} target="_blank" className="flex items-center gap-4">
                            <Image src={"/svg/linkedin.svg"} alt="linkedin" width={36} height={36} className="p-[6px] border-2 rounded-lg border-[#414245]" /> <span>Linkedin</span>
                        </Link>
                        <Link href={data?.audition?.spotify ?? "#"} target="_blank" className="flex items-center gap-4">
                            <Image src={"/svg/spotify.svg"} alt="spotify" width={36} height={36} className="p-[6px] border-2 rounded-lg border-[#414245]" /> <span>Spotify</span>
                        </Link>
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="grid sm:grid-cols-2 gap-x-6 gap-y-8 h-fit">
                        <CustomInput value={data?.audition?.campaignName || "Campaign Name"} alt="company" readOnly />
                        <CustomInput value={data?.audition?.auditionDate ? data?.audition?.auditionDate.split("T")[0] : "Audition Date"} alt="date" readOnly />
                        <CustomInput value={data?.audition?.hired === false ? "Not Hired" : "Hired"} alt="hired" readOnly />

                    </div>
                    <CustomTextArea rows={8} value={data?.audition?.notes || "Notes......."} readOnly />
                </div>
            </div>
            <div className="my-8">
                <Image src="/jpg/player.jpg" alt="player" width={1050} height={1050} priority className="w-full" />
            </div>
        </div>
    )
}
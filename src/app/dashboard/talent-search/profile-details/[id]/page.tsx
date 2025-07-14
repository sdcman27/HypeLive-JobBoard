"use client";
import CustomInput from "@/components/custom-input/custom-input";
import LocationIcon from "@/app/assets/svg/location.svg";
import FollowersIcon from "@/app/assets/svg/followers.svg";
import CustomTextArea from "@/components/custom-textarea/custom-textarea";
import Image from "next/image";
import { useTalentHubUserDetails } from "@/lib/hooks/useTalentSearch";
import UserCardSkeleton from "@/components/skeleton/user-card/user-card";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Params = Promise<{ id: string }>;
export default function ProfileDetails({ params }: { params: Params }) {
  const router = useRouter();
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [userId, setUserId] = React.useState<string | null>(null);
  const [showDropdown, setShowDropdown] = React.useState(false);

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
  const { data, isLoading, isError } = useTalentHubUserDetails(
    userId as string
  );
  if (loading || isLoading) {
    return <UserCardSkeleton />;
  }
  if (error || isError) {
    return (
      <div className="text-red-500 text-center py-6">
        User not found or an error occurred.
      </div>
    );
  }
  if (!data) {
    return (
      <div className="text-gray-500 text-center py-6">
        No user data available.
      </div>
    );
  }
  console.log(data, "details");
  return (
    <>
      <div className="relative w-full mb-6">
        {/* Header with toggle */}
        <div
          className={`flex items-center gap-2 w-fit ${
            data?.latestCallId
              ? "cursor-pointer"
              : "cursor-not-allowed opacity-60"
          }`}
          onClick={() => {
            if (data?.latestCallId) setShowDropdown((prev) => !prev);
          }}
        >
          <h2 className="text-white font-semibold text-xl">
            Talent Hub Profile
          </h2>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>

        {/* Dropdown */}
        {showDropdown && data?.latestCallId && (
          <div className="absolute bg-[#2C2D31] border border-[#414245] mt-2 rounded shadow-lg z-10">
            <button
              className="block w-full px-4 py-2 text-left text-white hover:bg-[#3A3B40]"
              onClick={() =>
                router.push(
                  `/dashboard/auditions/past-auditions/${data.latestCallId}`
                )
              }
            >
              Past Auditions Details
            </button>
          </div>
        )}
      </div>
      <div className="sm:py-6 max-w-[1550px] bg-[#232428] p-4 rounded-xl mt-6">
        <div className="md:flex gap-6">
          {/* left part */}
          <div className="w-fit bg-[#2C2D31] rounded-xl max-w-[350px] ">
            <div className="p-4 border-b border-[#414245]">
              <div>
                <Image
                  src={data?.avatar || "/dummy-user.avif"}
                  alt={data?.username || "user"}
                  width={150}
                  height={150}
                  className="w-[150px] h-[150px] rounded-full object-cover mx-auto"
                />
              </div>
              <h3 className="font-semibold capitalize text-center mt-4 mb-2 text-primary sm:text-xl text-lg">
                {data?.username || "--"}
              </h3>
              <p className="text-center text-sm">{data?.category || "--"}</p>
            </div>
            <div className="p-4 space-y-4">
              <Link
                href={data?.twitter ?? "#"}
                target="_blank"
                className="flex items-center gap-4"
              >
                <Image
                  src={"/svg/twitter.svg"}
                  alt="twitter"
                  width={36}
                  height={36}
                  className="p-[6px] border-2 rounded-lg border-[#414245]"
                />{" "}
                <span>Twitter</span>
              </Link>
              <Link
                href={data?.instagram ?? "#"}
                target="_blank"
                className="flex items-center gap-4"
              >
                <Image
                  src={"/svg/instagram.svg"}
                  alt="instagram"
                  width={36}
                  height={36}
                  className="p-[6px] border-2 rounded-lg border-[#414245]"
                />{" "}
                <span>Instagram</span>
              </Link>
              <Link
                href={data?.linkedin ?? "#"}
                target="_blank"
                className="flex items-center gap-4"
              >
                <Image
                  src={"/svg/linkedin.svg"}
                  alt="linkedin"
                  width={36}
                  height={36}
                  className="p-[6px] border-2 rounded-lg border-[#414245]"
                />{" "}
                <span>Linkedin</span>
              </Link>
              <Link
                href={data?.spotify ?? "#"}
                target="_blank"
                className="flex items-center gap-4"
              >
                <Image
                  src={"/svg/spotify.svg"}
                  alt="spotify"
                  width={36}
                  height={36}
                  className="p-[6px] border-2 rounded-lg border-[#414245]"
                />{" "}
                <span>Spotify</span>
              </Link>
              <button className="border rounded-lg border-[#414245] w-full py-2 mt-4">
                Message
              </button>
            </div>
          </div>
          {/* right part */}
          <div className="w-full">
            {/* Top right star icon */}
            <div className="flex justify-end mb-4">
              <Image
                src="/png/star.png"
                alt="star"
                width={52}
                height={52}
                priority
              />
            </div>

            {/* Location Field */}
            <div className="mb-6">
              <CustomInput
                label="Location"
                placeholder="Location"
                value={data?.location ?? "--"}
                icon={LocationIcon}
                alt="location"
                readOnly
                secondary
              />
            </div>

            {/* Row: Birthdate, Follower Count, Gender */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              <CustomInput
                label="Birthdate"
                placeholder="Birthdate"
                value={data?.dob ? data?.dob.split("T")[0] : "--"}
                readOnly
                secondary
              />
              <CustomInput
                label="Follower Count"
                placeholder="Follower Count"
                value={data?.followerCount ?? "--"}
                icon={FollowersIcon}
                alt="followers"
                readOnly
                secondary
              />
              <CustomInput
                label="Gender"
                placeholder="Gender"
                value={data?.gender ?? "--"}
                readOnly
                secondary
              />
            </div>

            {/* Row: Total Contracts, Your Contracts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div className="w-full">
                <CustomInput
                  label="Number of Total Contracts"
                  placeholder="--"
                  value={data?.contractCount ?? "--"}
                  readOnly
                  secondary
                  highlightBorder
                />
              </div>
              <div className="w-full">
                <CustomInput
                  label="Number of Your Contracts"
                  placeholder="--"
                  value={data?.contractCount ?? "0"}
                  readOnly
                  secondary
                  highlightBorder
                />
              </div>
            </div>

            {/* About Me */}
            <div>
              <CustomTextArea
                label="About Me"
                placeholder="Lorem ipsum..."
                rows={4}
                readOnly
                value={data?.bio ?? ""}
                secondary
              />
            </div>
          </div>
        </div>
      </div>
      <div className="my-8">
        <h3 className="text-lg font-semibold mb-2">Showcase Tape</h3>
        <Image
          src="/png/player.png"
          alt="player"
          width={1050}
          height={1050}
          priority
          className="w-full"
        />
        {/* <video src={data?.url ?? ""}></video> */}
      </div>
    </>
  );
}

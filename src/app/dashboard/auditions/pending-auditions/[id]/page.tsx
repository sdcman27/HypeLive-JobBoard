"use client"
import CustomInput from "@/components/custom-input/custom-input";
import CustomTextArea from "@/components/custom-textarea/custom-textarea";
import UserCardUi from "@/components/user-card-ui/userCard-ui";
import { useAuditionsDetails, useUpdateAudition } from "@/lib/hooks/useAuditions";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import React from "react";
import { toast } from "react-toastify";

export default function StartAuditions() {
  const params = useParams();
  const auditionId = params?.id as string;
  const { data, isError, isLoading } = useAuditionsDetails(auditionId);
  const [hiredStatus, setHiredStatus] = React.useState("not-hired");
  const [notes, setNotes] = React.useState("");
  const [auditionsDate, setAuditionsDate] = React.useState<string | null>("")

  const { mutate: updateAudition, isPending } = useUpdateAudition();
  console.log(data, "data")

  React.useEffect(() => {
    if (data?.audition?.hired !== undefined) {
      setHiredStatus(data.audition.hired ? "hired" : "not-hired");
    }
    if (data?.audition?.notes) {
      setNotes(data.audition.notes);
    }
    if (data?.audition?.scheduledAt) {
      setAuditionsDate(data?.audition?.auditionDate as string)
    }
  }, [data]);

  const handleSave = () => {
    updateAudition(
      {
        callId: auditionId,
        payload: {
          hired: hiredStatus === "hired",
          notes: notes || "",
          //   scheduledAt: auditionsDate || "",
          status: hiredStatus === "hired" ? "completed" : "pending"
        },
      },
      {
        onSuccess: () => {
          toast.success("Audition updated successfully!");
        },
        onError: () => {
          toast.error("Failed to update audition.");
        },
      }
    );
  };

  if (isLoading) {
    return <div>Loading audition details...</div>;
  }
  if (isError || !data) {
    return <div>Something went wrong while fetching audition details. Please try again later.</div>;
  }

  return (
    <div className="sm:py-6 max-w-[1550px]">
      <div className="grid lg:grid-cols-[1fr_2.4fr] gap-12">
        <div className="w-fit">
          <UserCardUi
            profile
            imageUrl={data?.audition?.talentAvatar || "/dummy-user.avif"}
            userName={data?.audition?.fullName || "--"}
            role={data?.audition?.categoryName}
            alt={data?.audition?.talentUsername}
          />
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
            <CustomInput
              placeholder="Campaign Name"
              alt="company"
              value={data?.audition?.campaignName || "Campaign Name"}
              readOnly
            />
            <CustomInput
              placeholder="Audition Date"
              alt="date"
              value={auditionsDate || ""}
              onChange={(e) => setAuditionsDate(e.target.value)}
            />
            <select
              name={"hired"}
              id={"hired"}
              value={hiredStatus}
              onChange={(e) => setHiredStatus(e.target.value)}
              className={`w-full h-full w-[195px] border border-primary !rounded-md focus:outline-none py-2 px-2 cursor-pointer !h-[52px]`}
            >
              <option className="bg-black" value="hired">
                Hired
              </option>
              <option className="bg-black" value={"not-hired"}>
                Not Hired
              </option>
            </select>
          </div>
          <CustomTextArea
            rows={4}
            placeholder={"Notes......."}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <div className="text-right">
            <button
              onClick={handleSave}
              className="bg-theme rounded-lg cursor-pointer w-28 h-8"
              disabled={isPending}
            >
              {isPending ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      </div>
      <div className="my-8">
        <Image
          src="/jpg/player.jpg"
          alt="player"
          width={1050}
          height={1050}
          priority
          className="w-full"
        />
      </div>
    </div>
  );
}

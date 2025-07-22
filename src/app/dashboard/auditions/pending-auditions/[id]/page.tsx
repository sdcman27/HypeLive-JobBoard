"use client";
import CustomInput from "@/components/custom-input/custom-input";
import CustomTextArea from "@/components/custom-textarea/custom-textarea";
import {
  useAuditionsDetails,
  useUpdateAudition,
} from "@/lib/hooks/useAuditions";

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
  const [auditionsDate, setAuditionsDate] = React.useState<string | null>("");

  const { mutate: updateAudition, isPending } = useUpdateAudition();
  console.log("data", data);

  React.useEffect(() => {
    if (data?.audition?.hired !== undefined) {
      setHiredStatus(data.audition.hired ? "hired" : "not-hired");
    }
    if (data?.audition?.notes) {
      setNotes(data.audition.notes);
    }
    if (data?.audition?.scheduledAt) {
      setAuditionsDate(data?.audition?.auditionDate as string);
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
          status: hiredStatus === "hired" ? "confirmed" : "pending",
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

  const formattedAuditionDate = auditionsDate
    ? new Date(auditionsDate).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
      })
    : "";

  if (isLoading) {
    return <div className="mt-6">Loading audition details...</div>;
  }
  if (isError || !data) {
    return (
      <div className="mt-6">
        Something went wrong while fetching audition details. Please try again
        later.
      </div>
    );
  }

  return (
    <div className="sm:py-6 max-w-[1550px] bg-[#232428] p-6 rounded-xl mt-6">
      <div className="grid lg:grid-cols-[1fr_2.4fr] gap-12">
        <div className="w-fit bg-[#2C2D31] rounded-xl max-w-[350px] w-full">
          <div className="p-4 border-b border-[#414245]">
            <div>
              <Image
                src={data?.audition?.talentAvatar || "/dummy-user.avif"}
                alt={data?.audition?.talentUsername || "user"}
                width={150}
                height={150}
                className="w-[150px] h-[150px] rounded-full object-cover mx-auto"
              />
            </div>
            <h3 className="font-semibold capitalize text-center mt-4 mb-2 text-primary sm:text-xl text-lg">
              {data?.audition?.talentUsername || "--"}
            </h3>
            <p className="text-center text-sm">
              {data?.audition?.categoryName || "--"}
            </p>
          </div>
          <div className="p-4 space-y-4">
            <Link
              href={data?.audition?.twitter ?? "#"}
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
              href={data?.audition?.instagram ?? "#"}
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
              href={data?.audition?.linkedin ?? "#"}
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
              href={data?.audition?.spotify ?? "#"}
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
        <div className="space-y-8">
          <div className="flex justify-end mb-4">
            <Image
              src="/png/star.png"
              alt="star"
              width={52}
              height={52}
              priority
            />
          </div>
          <div className="space-y-6">
            <CustomInput
              label="Campaign Name"
              placeholder="N/A"
              alt="company"
              value={data?.audition?.campaignName || "Campaign Name"}
              readOnly
              secondary
            />
            <CustomInput
              label="Audition Date"
              placeholder=""
              alt="date"
              value={formattedAuditionDate || ""}
              onChange={(e) => setAuditionsDate(e.target.value)}
              icon="/svg/calender.svg"
              secondary
            />
            <select
              name={"hired"}
              id={"hired"}
              value={hiredStatus}
              onChange={(e) => setHiredStatus(e.target.value)}
              className={`w-full h-full w-[195px] border border-secondary mt-2 !rounded-md focus:outline-none py-2 px-2 cursor-pointer !h-[52px]`}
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
            label="Notes......."
            rows={6}
            placeholder={"N/A"}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            secondary
          />
          <div className="text-right">
            <button
              onClick={handleSave}
              className="bg-golden rounded-lg cursor-pointer w-28 h-8"
              disabled={isPending}
            >
              {isPending ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      </div>
      <div className="my-8">
        <Image
          src="/png/live-kit.png"
          alt="livekit"
          width={1050}
          height={1050}
          priority
          className="w-full"
        />
      </div>
    </div>
  );
}

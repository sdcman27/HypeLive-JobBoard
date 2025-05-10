"use client"
import CustomInput from "@/components/custom-input/custom-input";
import { useTalentHubCategory, useTalentHubMyProfile, useUpdateTalentHubProfile } from "@/lib/hooks/useTalentSearch";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { toast } from "react-toastify";

export default function Profile() {
    const { data, isLoading, isError } = useTalentHubMyProfile();
    const { data: categories, isLoading: isCategoryLoading, isError: isCategoryError } = useTalentHubCategory();
    // for profile update
    const { mutateAsync: updateProfileAsync, isPending: isUpdating } = useUpdateTalentHubProfile();


    console.log(categories, "categories")


    const [isEditing, setIsEditing] = React.useState(false);
    const [formData, setFormData] = React.useState({
        gender: "N/A",
        bio: "N/A",
        category: "N/A"
    });
    React.useEffect(() => {
        if (data) {
            setFormData({
                gender: data.gender || "",
                category: data.category || "",
                bio: data.bio || "",
            });
        }
    }, [data]);
    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };
    const handleEditClick = () => {
        setFormData({
            gender: data?.gender || "",
            bio: data?.bio || "",
            category: data?.category || ""
        });
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
    };

    const handleSave = () => {
        // TODO: call update API here
        if (!formData.gender || !formData.bio || !formData.category) {
            toast.error("All fields are required.");
            return;
        }
        toast.promise(
  updateProfileAsync(formData).then(() => {
    setIsEditing(false);
  }),
  {
    pending: "Saving...",
    success: "Profile updated successfully!",
    error: "Failed to update profile. Please try again.",
  }
);
        console.log("Saving changes:", formData);
        setIsEditing(false);
    };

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
    if (isCategoryLoading) return <div>Loading categories...</div>;
    if (isCategoryError) return <div>Failed to load categories.</div>;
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
                            <h3 className="font-semibold capitalize text-center mt-4 mb-2 text-primary sm:text-xl text-lg"> {data?.firstName || ""} {data?.lastName || ""} {!data?.firstName && !data?.lastName ? "N/A" : ""}</h3>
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
                                <CustomInput label="Gender" value={formData.gender} readOnly={!isEditing} secondary={!isEditing} onChange={(e) => handleChange("gender", e.target.value)} />
                                {/* <CustomInput label="Category" value={formData.category} readOnly={!isEditing} secondary={!isEditing} onChange={(e) => handleChange("category", e.target.value)} /> */}
                                {
                                    isEditing ? (
                                        <div>
                                            <label className="block font-medium text-white">Category</label>
                                            <select
                                                value={formData.category}
                                                onChange={(e) => handleChange("category", e.target.value)}
                                                className="text-white border border-primary bg-[#232428] rounded-md px-3 py-2 w-full h-[52px] !rounded-lg focus:outline-none capitalize mt-1.5"
                                            >
                                                <option value="">Select Category</option>
                                                {categories?.map((cat, idx) => (
                                                    <option key={idx} value={cat}>
                                                        {cat}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    ) : (
                                        <CustomInput
                                            label="Category"
                                            value={formData.category || "N/A"}
                                            readOnly
                                            secondary
                                        />
                                    )
                                }

                                <CustomInput label="Followers Count" value={data?.followers || "N/A"} readOnly secondary />
                                <CustomInput label="Location" value={data?.location || "N/A"} readOnly secondary />
                                <CustomInput label="Bio" value={formData.bio} readOnly={!isEditing} secondary={!isEditing} onChange={(e) => handleChange("bio", e.target.value)} />
                            </div>
                        </div>
                        <div className="flex justify-end mt-6 gap-4">
                            {!isEditing ? (
                                <button onClick={handleEditClick} className="bg-primary cursor-pointer px-4 py-1.5 rounded-md font-semibold text-black flex gap-2 items-center">
                                    <Image src={"/png/edit.png"} alt="edit" width={18} height={18} />
                                    <span>Edit</span>
                                </button>
                            ) : (
                                <>
                                    <button
                                        onClick={handleSave}
                                        disabled={isUpdating}
                                        className="bg-primary px-4 py-1.5 rounded-md font-semibold text-white disabled:opacity-50 cursor-pointer"
                                    >
                                        {isUpdating ? "Saving..." : "Save"}
                                    </button>
                                    <button onClick={handleCancel} className="bg-red-500 cursor-pointer px-4 py-1.5 rounded-md font-semibold text-white">Cancel</button>
                                </>
                            )}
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
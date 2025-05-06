"use server"
import { IHire, IHiredTalentDetailsResponse } from "@/types/ICampaigns";
import { axiosInstance } from "../supabase/fetch/axios";

export const fetchHiredList = async (): Promise<IHire[]> => {
    const response = await axiosInstance.get("/talenthub/recruiter/hired");
    return response?.data?.hires;
  };

  export const fetchHiredUserDetails = async (talentUserId: string): Promise<IHiredTalentDetailsResponse> => {
    console.log(talentUserId,"idddddd")
    const response = await axiosInstance.get(`/talenthub/recruiter/hired/${talentUserId}`);
    console.log(response,"resss")
    return response?.data?.talent;
};
"use server"
import { IHire, IHiredTalentDetailsResponse, IJobResponse } from "@/types/ICampaigns";
import { axiosInstance } from "../../app/supabase/axios";

export const fetchHiredList = async (): Promise<IHire[]> => {
    const response = await axiosInstance.get("/talenthub/recruiter/hired");
    return response?.data?.hires;
  };

  export const fetchHiredUserDetails = async (talentUserId: string): Promise<IHiredTalentDetailsResponse> => {
    const response = await axiosInstance.get(`/talenthub/recruiter/hired/${talentUserId}`);
    console.log(response,"resss")
    return response?.data?.talent;
};

export interface ICreateJobPayload {
  title: string;
  summary?: string;
  jobDuration: string;
  budgetType?: string;
  minHourlyRate?: number;
  maxHourlyRate?: number;
}

export const createJob = async (payload: ICreateJobPayload): Promise<IJobResponse | null> => {
  console.log('📡 Attempting API call with:', payload);

  try {
    const response = await axiosInstance.post('/talenthub/jobs', {
      type: 'job',
      ...payload,
    });

    console.log('🌐 API Raw Response:', response);
return response?.data;
  } catch (error) {
    console.error('❌ Job creation failed:', error);
    return null;
  }
};

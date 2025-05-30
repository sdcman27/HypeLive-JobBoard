"use server"
import { axiosInstance } from "../../app/supabase/axios";
import { IAudition, IAuditionsList } from "@/types/IAuditions";

export const fetchAuditonsPendingList = async (): Promise<IAuditionsList> => {
    const response = await axiosInstance.get(`/talenthub/auditions/pending`);
    // console.log(response.data,"dataaaaa"); 
    return response.data;
};
export const fetchAuditonsPastList = async (): Promise<IAuditionsList> => {
    const response = await axiosInstance.get(`/talenthub/auditions/past`);
    // console.log(response.data,"dataaaaa"); 
    return response.data;
};
export const scheduleAudition = async (data: {
    talentUserId: string;
    jobId: string;
    scheduledAt?: string;
}) : Promise<IAudition> => {
    const response = await axiosInstance.post(`/talenthub/auditions`, data);
    return response.data;
};
export const fetchAuditonsDetails = async (id:string): Promise<IAudition> => {
    const response = await axiosInstance.get(`/talenthub/auditions/${id}`);
    // console.log(response.data,"dataaaaa"); 
    return response.data;
};
interface UpdateAuditionPayload {
    scheduledAt?: string;
    status?: string;
    hired?: boolean;
    notes?: string;
  }
  
  export const updateAudition = async (
    callId: string,
    payload: UpdateAuditionPayload
  ): Promise<IAudition> => {
    const response = await axiosInstance.patch(`/talenthub/auditions/${callId}`, payload);
    return response.data.audition;
  };
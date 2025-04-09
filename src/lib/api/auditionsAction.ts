"use server"
import { axiosInstance } from "../supabase/fetch/axios";
import { IAuditionsList } from "@/types/IAuditions";

export const fetchAuditonsPendingList = async () : Promise<IAuditionsList> => {
    const response = await axiosInstance.get(`/talenthub/auditions/pending`);
    // console.log(response.data,"dataaaaa"); 
    return response.data; 
};

"use server"
import { ITalentSearchProfile, IUsersList } from "@/types/ISearch";
import { axiosInstance } from "../supabase/fetch/axios";


export const fetchTalentHubUsersList = async (viewType: string) : Promise<IUsersList> => {
    const response = await axiosInstance.get(`/talenthub/search?viewType=${viewType}`);
    // console.log(response.data,"dataaaaa"); 
    return response?.data; 
};
export const fetchTalentHubUsersDetails = async (userId: string) : Promise<ITalentSearchProfile> => {
    const response = await axiosInstance.get(`/talenthub/details/${userId}`);
    console.log(response.data,"dataaaaa"); 
    return response.data; 
};

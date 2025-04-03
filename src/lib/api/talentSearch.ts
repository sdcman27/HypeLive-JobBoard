
"use server"
import { axiosInstance } from "../supabase/fetch/axios";


export const fetchTalentHubUsersList = async (viewType: string) => {
    const response = await axiosInstance.get(`/talenthub/search?viewType=${viewType}`);
    console.log(response.data,"dataaaaa"); // ✅ Sirf actual data print karo
    return response.data; // ✅ Sirf data return karo
};
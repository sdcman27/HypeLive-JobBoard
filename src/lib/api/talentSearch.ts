
"use server"
import { ITalentSearchProfile, IUsersList, TalentCategoryList, TalentHubSearchFilters } from "@/types/ISearch";
import { axiosInstance } from "../supabase/fetch/axios";


// export const fetchTalentHubUsersList = async (viewType: string) : Promise<IUsersList> => {
//     const response = await axiosInstance.get(`/talenthub/search?viewType=${viewType}`);
//     // console.log(response.data,"dataaaaa"); 
//     return response?.data; 
// };
export const fetchTalentHubUsersList = async (
    filters: TalentHubSearchFilters ={} 
  ): Promise<IUsersList> => { 
    const cleanFilters: Partial<Record<keyof TalentHubSearchFilters, string | number>> = {};

  Object.entries(filters || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      cleanFilters[key as keyof TalentHubSearchFilters] = value as string | number;
    }
  });

  const response = await axiosInstance.get('/talenthub/search', {
    params: cleanFilters,
  });
    return response.data;
  };
export const fetchTalentHubUsersDetails = async (userId: string) : Promise<ITalentSearchProfile> => {
    const response = await axiosInstance.get(`/talenthub/details/${userId}`);
    // console.log(response.data,"dataaaaa"); 
    return response.data; 
};
export const fetchTalentSearchCategory = async () : Promise<TalentCategoryList> => {
    const response = await axiosInstance.get(`/talenthub/categories`);
    // console.log(response.data,"dataaaaa"); 
    return response.data; 
};

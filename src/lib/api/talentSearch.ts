
"use server"
import { ITalentSearchProfile, IUsersList, TalentCategoryList, TalentHubSearchFilters } from "@/types/ISearch";
import { axiosInstance } from "../../app/supabase/axios";
import { IUserEditProfile, IUserProfile } from "@/types/IUser";
import axios from "axios";


// export const fetchTalentHubUsersList = async (viewType: string) : Promise<IUsersList> => {
//     const response = await axiosInstance.get(`/talenthub/search?viewType=${viewType}`);
//     // console.log(response.data,"dataaaaa"); 
//     return response?.data; 
// };
export const fetchTalentHubUsersList = async (
  filters: TalentHubSearchFilters = {}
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
export const fetchTalentHubUsersDetails = async (userId: string): Promise<ITalentSearchProfile> => {
  const response = await axiosInstance.get(`/talenthub/details/${userId}`);
  // console.log(response.data,"dataaaaa"); 
  return response.data;
};
export const fetchTalentSearchCategory = async (): Promise<TalentCategoryList> => {
  const response = await axiosInstance.get(`/talenthub/categories`);
  // console.log(response.data,"dataaaaa"); 
  return response.data;
};


// for logged in user profile
export const fetchTalentProfile = async (): Promise<IUserProfile | null> => {
  try {
    const response = await axiosInstance.get("/talenthub/me");

    if (!response.data?.userId) {
      throw new Error("Invalid profile data received.");
    }

    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:", error.response?.data || error.message);
    } else if (error instanceof Error) {
      console.error("General Error:", error.message);
    } else {
      console.error("Unknown error occurred.");
    }
    return null;
  }
};

// for edit my user profile:
export interface IUpdateTalentProfilePayload {
  gender?: string;
  bio?: string;
  category?: string;
}

export const updateTalentProfile = async (
  payload: IUpdateTalentProfilePayload
): Promise<IUserEditProfile | null> => {
  try {
    const response = await axiosInstance.patch("/talenthub/profile", payload);

    if (!response.data?.userId) {
      throw new Error("Invalid update response.");
    }

    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:", error.response?.data || error.message);
    } else if (error instanceof Error) {
      console.error("General Error:", error.message);
    } else {
      console.error("Unknown error occurred.");
    }
    return null;
  }
}
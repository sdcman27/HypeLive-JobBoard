"use server"
import { IAnalyticsResponse, ICategoryPostsResponse } from "@/types/IDashboard";
import axios from "axios";
import { axiosInstance } from "../../app/supabase/axios";

export const fetchDashboardCategories = async (
  page = 1,
  limit = 10
): Promise<ICategoryPostsResponse | null> => {
  try {
    const response = await axiosInstance.get(
      `/talenthub/dashboard/category?page=${page}&limit=${limit}`
    );
    console.log(response,"resssss")

    if (!response.data || !response.data.category || !response.data.posts) {
      throw new Error("Invalid category data received.");
    }

    return {
      category: response.data.category,
      posts: response.data.posts
    };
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
export const fetchApplicationsAnalytics = async (): Promise<IAnalyticsResponse | null> => {
  try {
    const response = await axiosInstance.get("/talenthub/recruiter/applications-analytics");

    if (!response.data) {
      throw new Error("Invalid analytics data received.");
    }

    return response?.data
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
"use server"
import { ICoWorkerResponse } from "@/types/ISettings";
import { axiosInstance } from "../supabase/fetch/axios";
import axios from "axios";

export const fetchCoWorkers = async (): Promise<ICoWorkerResponse[] | null> => {
  try {
    const response = await axiosInstance.get("/talenthub/co-workers");

    if (!Array.isArray(response.data)) {
      throw new Error("Invalid co-workers data received.");
    }

    return response.data; // ✅ This should be pure JSON (no response object, no metadata)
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
"use server"
import { IAddCoWorkerResponse, ICoWorkerResponse, ICoworkerUpdate, IDashboardCountsResponse } from "@/types/ISettings";
import { axiosInstance } from "../../app/supabase/axios";
import axios from "axios";

export const fetchCoWorkers = async (): Promise<ICoWorkerResponse[] | null> => {
  try {
    const response = await axiosInstance.get("/talenthub/coworkers");

    if (!Array.isArray(response.data)) {
      throw new Error("Invalid co-workers data received.");
    }

    console.log("coworkers", response)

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
export const fetchDashboardCounts = async (): Promise<IDashboardCountsResponse | null> => {
  try {
    const response = await axiosInstance.get("/talenthub/dashboard/counts");

    if (!response.data || typeof response.data !== "object") {
      throw new Error("Invalid dashboard counts data received.");
    }
console.log("res", response)
    return response.data; // ✅ Expected to be pure JSON without metadata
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

export interface IAddCoWorkerPayload {
  coWorkerUserId: string;
  category: string;
}
export const addCoWorker = async (
  data: IAddCoWorkerPayload
): Promise<IAddCoWorkerResponse | null> => {
  try {
    const response = await axiosInstance.post("/talenthub/coworkers", data);

    if (!response.data || typeof response.data !== "object") {
      throw new Error("Invalid response received from addCoWorker API.");
    }

    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:", error.response?.data || error.message);
    } else if (error instanceof Error) {
      console.error("General Error:", error.message);
    } else {
      console.error("Unknown error occurred while adding co-worker.");
    }
    return null;
  }
};

// delete coworker
export const deleteCoworker = async (coworkerId: string): Promise<boolean> => {
  try {
    const response = await axiosInstance.delete(`/talenthub/coworkers/${coworkerId}`);

    if (response.status !== 200) {
      throw new Error("Failed to delete coworker.");
    }

    return true; // ✅ Successfully deleted
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:", error.response?.data || error.message);
    } else if (error instanceof Error) {
      console.error("General Error:", error.message);
    } else {
      console.error("Unknown error occurred.");
    }
    return false;
  }
};
// update coworker status and category
export interface IUpdateCoworkerPayload {
  category: string;
  status: "pending" | "accepted" | "rejected";
}
export const updateCoworker = async (
  coworkerId: string,
  updateData: IUpdateCoworkerPayload
): Promise<ICoworkerUpdate> => {
  try {
    const response = await axiosInstance.patch(`/talenthub/coworkers/${coworkerId}`, updateData);

    if (response.status !== 200) {
      throw new Error("Failed to update coworker.");
    }

    return response.data as ICoworkerUpdate;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error("Axios Error:", error.response?.data || error.message);
    } else if (error instanceof Error) {
      console.error("General Error:", error.message);
    } else {
      console.error("Unknown error occurred.");
    }

    throw new Error("Update coworker request failed."); // 🔥 force the mutation to fail
  }
};



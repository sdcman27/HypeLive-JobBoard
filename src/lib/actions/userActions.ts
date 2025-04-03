"use server";

import { ServerActionResponse } from "./error";
import { UserService } from "../talent-api/user-service";
import { IUser } from "../interface/IUser";
// import { isActionError, ServerActionResponse } from "@/lib/actions/error";




export const isSuperAdmin = async (): Promise<
    ServerActionResponse<boolean>
> => {
    try {
        const user = await UserService.isSuperAdmin();
        return user
    } catch (error: unknown) {
        let errorMessage = "You are not superadmin"; 
        if (error instanceof Error) {
            errorMessage = error.message || errorMessage;
        }

        if (typeof error === "object" && error !== null && "response" in error) {
            const axiosError = error as { response?: { data?: { message?: string } } };
            errorMessage = axiosError.response?.data?.message || errorMessage;
        }
        return { error: errorMessage };
    }
};

export const loggOut = async (): Promise<ServerActionResponse<null>> => {
    try {
        await UserService.logoutUser();
        return null
    } catch (error: unknown) {
        if (error instanceof Error) {
            return { error: error.message || "Logout failed" };
        }
        return { error: "Logout failed" };
    }
};

export const getLoggedInUsers = async (): Promise<
    ServerActionResponse<IUser>
> => {
    try {
        const user = await UserService.getLoggedInUsers();
        return user
    } catch (error: unknown) {
        if (error instanceof Error) {
            return { error: error.message || "Failed to fetch logged-in user" };
        }
        return { error: "Failed to fetch logged-in user" };
    }
};






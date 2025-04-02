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
    } catch (error: any) {
        return { error: error.response?.data?.message || "You are not superadmin" };
    }
};

export const loggOut = async (): Promise<ServerActionResponse<null>> => {
    try {
        await UserService.logoutUser();
        return null
    } catch (error: any) {
        return { error: "Logout failed" };
    }
};

export const getLoggedInUsers = async (): Promise<
    ServerActionResponse<IUser>
> => {
    try {
        const user = await UserService.getLoggedInUsers();
        return user
    } catch (error: any) {
        return { error: "Failed to fetch logged-in user" };
    }
};






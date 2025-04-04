import { useQuery } from "@tanstack/react-query";
import { fetchTalentHubUsersDetails, fetchTalentHubUsersList } from "../api/talentSearch";
import { QueryKeys } from "../enums/enums";
import { ITalentSearchProfile } from "@/types/ISearch";


export const useTalentHubUsersList = (viewType: string) => {
    return useQuery({
        queryKey: [QueryKeys.TALENT_HUB_USERS, viewType],
        queryFn: () => fetchTalentHubUsersList(viewType),
        enabled:Boolean(viewType),
        retry: 1, 
      });
};
export const useTalentHubUserDetails = (userId: string) => {
    return useQuery<ITalentSearchProfile, Error, ITalentSearchProfile, [string, string]>({
        queryKey: [QueryKeys.TALENT_HUB_USERS_DETAILS, userId],
        queryFn: () => fetchTalentHubUsersDetails(userId),
        enabled:Boolean(userId),
        retry: 1, 
      });
};

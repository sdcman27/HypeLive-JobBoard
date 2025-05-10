import { useMutation, useQuery } from "@tanstack/react-query";
import { fetchTalentHubUsersDetails, fetchTalentHubUsersList, fetchTalentProfile, fetchTalentSearchCategory, IUpdateTalentProfilePayload, updateTalentProfile } from "../api/talentSearch";
import { QueryKeys } from "../enums/enums";
import { TalentHubSearchFilters } from "@/types/ISearch";
import { IUserEditProfile } from "@/types/IUser";


export const useTalentHubUsersList = (filters: TalentHubSearchFilters) => {
    return useQuery({
        queryKey: [QueryKeys.TALENT_HUB_USERS, filters],
        queryFn: () => fetchTalentHubUsersList(filters),
        enabled:Boolean(filters),
        retry: 1, 
      });
};
export const useTalentHubUserDetails = (userId: string) => {
    return useQuery({
        queryKey: [QueryKeys.TALENT_HUB_USERS_DETAILS, userId],
        queryFn: () => fetchTalentHubUsersDetails(userId),
        enabled:Boolean(userId),
        retry: 1, 
      });
};
export const useTalentHubCategory = () => {
    return useQuery({
        queryKey: [QueryKeys.TALENT_HUB_USERS_DETAILS],
        queryFn: () => fetchTalentSearchCategory(),        
        retry: 1, 
      });
};

export const useTalentHubMyProfile = () => {
  return useQuery({
    queryKey: [QueryKeys.TALENT_HUB_MY_PROFILE],
    queryFn: fetchTalentProfile,
    retry: 1,
  });
};

export const useUpdateTalentHubProfile = () => {
  return useMutation<IUserEditProfile | null, unknown, IUpdateTalentProfilePayload>({
    mutationFn: updateTalentProfile,
  });
};
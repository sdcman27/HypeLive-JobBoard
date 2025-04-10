import { useQuery } from "@tanstack/react-query";
import { fetchAuditonsPastList, fetchAuditonsPendingList } from "../api/auditionsAction";
import { QueryKeys } from "../enums/enums";

export const useAuditionsPendingList = () => {
    return useQuery({
        queryKey: [QueryKeys.AUDITIONS_USERS_PENDING_LIST],
        queryFn: () => fetchAuditonsPendingList(),        
        retry: 1, 
      });
};
export const useAuditionsPastList = () => {
    return useQuery({
        queryKey: [QueryKeys.AUDITIONS_USERS_PAST_LIST],
        queryFn: () => fetchAuditonsPastList(),        
        retry: 1, 
      });
};
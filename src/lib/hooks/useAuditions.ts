import { useQuery } from "@tanstack/react-query";
import { fetchAuditonsPendingList } from "../api/auditionsAction";
import { QueryKeys } from "../enums/enums";

export const useAuditionsPendingList = () => {
    return useQuery({
        queryKey: [QueryKeys.AUDITIONS_USERS_PENDING_LIST],
        queryFn: () => fetchAuditonsPendingList(),        
        retry: 1, 
      });
};
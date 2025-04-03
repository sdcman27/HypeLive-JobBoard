import { useQuery } from "@tanstack/react-query";
import { fetchTalentHubUsersList } from "../api/talentSearch";
import { QueryKeys } from "../enums/enums";


export const useTalentHubUsersList = (viewType: string) => {
    return useQuery({
        queryKey: [QueryKeys.TALENT_HUB_USERS, viewType],
        queryFn: () => fetchTalentHubUsersList(viewType),
        enabled:Boolean(viewType)
      });
};
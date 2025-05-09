import { useQuery } from "@tanstack/react-query";
import { fetchCoWorkers } from "../api/settingsAction";
import { QueryKeys } from "../enums/enums";

export const useTalentHubCoWorkers = () => {
  return useQuery({
    queryKey: [QueryKeys.TALENT_HUB_CO_WORKERS],
    queryFn: fetchCoWorkers,
    retry: 1,
  });
};
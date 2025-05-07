import { useMutation, useQuery } from "@tanstack/react-query"
import { QueryKeys } from "../enums/enums"
import { createJob, fetchHiredList, fetchHiredUserDetails, ICreateJobPayload } from "../api/campaignsAction"
import { IJobResponse } from "@/types/ICampaigns"

export const useHiredList = () =>{
    return useQuery({
        queryKey: [QueryKeys.CAMPAIGNS_HIRED_LIST],
        queryFn: () => fetchHiredList(),
        retry: 1
    })
}
export const useHiredUserDetails = (id: string) => {
    return useQuery({
      queryKey: [QueryKeys.HIRED_USER_DETAILS, id],
      queryFn: () => fetchHiredUserDetails(id),
      enabled: Boolean(id),
      retry: 1,
    });
  };

  export const useCreateJob = () => {
    return useMutation<IJobResponse | null, Error, ICreateJobPayload>({
      mutationFn: (payload) => createJob(payload),
    });
  };
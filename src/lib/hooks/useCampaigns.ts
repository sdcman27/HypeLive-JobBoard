import { useQuery } from "@tanstack/react-query"
import { QueryKeys } from "../enums/enums"
import { fetchHiredList, fetchHiredUserDetails } from "../api/campaignsAction"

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
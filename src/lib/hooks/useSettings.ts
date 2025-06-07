import { useMutation, useQuery } from "@tanstack/react-query";
import { addCoWorker, deleteCoworker, fetchCoWorkers, fetchDashboardCounts, IUpdateCoworkerPayload, updateCoworker } from "../api/settingsAction";
import { QueryKeys } from "../enums/enums";
import { toast } from "react-toastify";
import { ICoworkerUpdate } from "@/types/ISettings";

export const useTalentHubCoWorkers = () => {
  return useQuery({
    queryKey: [QueryKeys.TALENT_HUB_CO_WORKERS],
    queryFn: fetchCoWorkers,
    retry: 1,
  });
};
export const useTalentHubDashboardCounts = () =>{
  return useQuery({
    queryKey: [QueryKeys.TALENT_HUB_DASHBOARD_COUNTS],
    queryFn: fetchDashboardCounts,
    retry: 1,
  })
}
export const useAddCoWorker = () => {
  return useMutation({
    mutationFn: addCoWorker,
    onSuccess: () => {
      toast.success("Co-worker successfully added.");
    },
    onError: () => {
      toast.error("Failed to add co-worker. Please try again.");
    },
  });
};
export const useDeleteCoworker = () => {
  return useMutation({
    mutationFn: (coworkerId: string) => deleteCoworker(coworkerId),
    onSuccess: () => {
      toast.success("Co-worker successfully deleted.");
    },
    onError: () => {
      toast.error("Failed to delete co-worker. Please try again.");
    },
  });
};
export const useUpdateCoworker = () => {
  return useMutation<ICoworkerUpdate, unknown, { id: string; data: IUpdateCoworkerPayload }>({
    mutationFn: ({ id, data }) => updateCoworker(id, data),
    // onSuccess: () => {
    //   toast.success("Co-worker successfully updated.");
    // },
    // onError: () => {
    //   toast.error("Failed to update co-worker. Please try again.");
    // },
  });
};
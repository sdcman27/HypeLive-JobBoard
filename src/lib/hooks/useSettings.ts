import { useMutation, useQuery } from "@tanstack/react-query";
import { addCoWorker, deleteCoworker, fetchCoWorkers, fetchDashboardCounts } from "../api/settingsAction";
import { QueryKeys } from "../enums/enums";
import { toast } from "react-toastify";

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
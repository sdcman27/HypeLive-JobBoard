import { useMutation, useQuery } from "@tanstack/react-query";
import { fetchAuditonsDetails, fetchAuditonsPastList, fetchAuditonsPendingList, scheduleAudition, updateAudition } from "../api/auditionsAction";
import { MutationKeys, QueryKeys } from "../enums/enums";
import { IAudition } from "@/types/IAuditions";
import { toast } from 'react-toastify';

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
interface ScheduleAuditionPayload {
  talentUserId: string;
  jobId: string;
  scheduledAt?: string;
}

export const useScheduleAudition = () => {
  return useMutation<IAudition, Error, ScheduleAuditionPayload>({
    mutationKey: ['schedule-audition'],
    mutationFn: scheduleAudition,
    retry: 1,
    onSuccess: (data) => {      
      toast.success('Audition scheduled successfully!');
      console.log('Scheduled Audition:', data);
      // add redirection or state update if needed
    },
    onError: (error) => {
      toast.error(error.message || 'Something went wrong!');
      console.error('Error scheduling audition:', error);
    },
  });
};
export const useAuditionsDetails = (id:string) => {
  return useQuery({
      queryKey: [QueryKeys.AUDITIONS_USERS_PAST_DETAILS],
      queryFn: () => fetchAuditonsDetails(id),  
      enabled:Boolean(id),
      retry: 1, 
    });
};
interface UpdateAuditionPayload {
  scheduledAt?: string;
  status?: string;
  hired?: boolean;
  notes?: string;
}
export const useUpdateAudition = () => {
  return useMutation({
    mutationKey: [MutationKeys.UPDATE_AUDITION],
    mutationFn: ({
      callId,
      payload,
    }: {
      callId: string;
      payload: UpdateAuditionPayload;
    }) => updateAudition(callId, payload),
  });
};
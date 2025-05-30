import { useQuery } from "@tanstack/react-query";

import { IAnalyticsResponse, ICategoryPostsResponse } from "@/types/IDashboard";
import { fetchApplicationsAnalytics, fetchDashboardCategories } from "../api/dashboardAction";
import { QueryKeys } from "../enums/enums";

interface UseDashboardCategoriesParams {
  page?: number;
  limit?: number;
}

export const useDashboardCategories = ({
  page = 1,
  limit = 10,
}: UseDashboardCategoriesParams) => {
  return useQuery<ICategoryPostsResponse | null>({
    queryKey: [QueryKeys.DASHBOARD_CATEGORIES, page, limit],
    queryFn: () => fetchDashboardCategories(page, limit),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useApplicationsAnalytics = () => {
  return useQuery<IAnalyticsResponse | null>({
    queryKey: [QueryKeys.APPLICATIONS_ANALYTICS],
    queryFn: fetchApplicationsAnalytics,
    // staleTime: 1000 * 60 * 5, // cache for 5 minutes
    retry: 1,
  });
};
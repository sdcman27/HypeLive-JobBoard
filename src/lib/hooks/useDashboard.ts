import { useQuery } from "@tanstack/react-query";

import { ICategoryPostsResponse } from "@/types/IDashboard";
import { fetchDashboardCategories } from "../api/dashboardAction";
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

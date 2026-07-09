import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchCampers } from '@/services/api';
import { CamperQueryFilters } from '@/types/camper';

export const useCampers = (filters: CamperQueryFilters) => {
  return useInfiniteQuery({
    queryKey: ['campers', filters],

    queryFn: ({ pageParam = 1 }) =>
      fetchCampers({ page: pageParam as number, ...filters }),

    initialPageParam: 1,

    getNextPageParam: lastPage => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
  });
};

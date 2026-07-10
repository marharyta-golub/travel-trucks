import axios from 'axios';
import { CampersApiResponse, CamperQueryFilters } from '../types/camper';

const BASE_URL = 'https://campers-api.goit.study';

const api = axios.create({
  baseURL: BASE_URL,
});

interface FetchCampersParams extends CamperQueryFilters {
  page: number;
  perPage?: number;
}

export const fetchCampers = async ({
  page,
  perPage = 4,
  ...filters
}: FetchCampersParams): Promise<CampersApiResponse> => {
  const formattedFilters: Record<string, string> = {};

  Object.entries(filters).forEach(([key, value]) => {
    if (value) {
      const stringValue = value.toString();

      if (key === 'form') {
        if (stringValue === 'Panel Van') formattedFilters[key] = 'panel_van';
        else if (stringValue === 'Semi Integrated')
          formattedFilters[key] = 'semi_integrated';
        else formattedFilters[key] = stringValue.toLowerCase();
      } else if (key === 'engine' || key === 'transmission') {
        formattedFilters[key] = stringValue.toLowerCase();
      } else {
        formattedFilters[key] = stringValue;
      }
    }
  });

  const response = await api.get<CampersApiResponse>('/campers', {
    params: {
      page,
      perPage,
      ...formattedFilters,
    },
  });

  return response.data;
};

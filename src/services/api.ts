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
  const response = await api.get<CampersApiResponse>('/campers', {
    params: {
      page,
      perPage,
      ...filters,
    },
  });

  return response.data;
};

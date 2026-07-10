import axios from 'axios';
import { CampersApiResponse, CamperQueryFilters } from '../types/camper';

const BASE_URL = 'https://campers-api.goit.study';

const api = axios.create({
  baseURL: BASE_URL,
});

export interface GalleryItem {
  id: string;
  camperId: string;
  thumb: string;
  original: string;
  order: number;
}

export interface CamperDetails {
  id: string;
  name: string;
  price: number;
  rating: number;
  totalReviews: number;
  location: string;
  description: string;
  form: 'alcove' | 'panel_van' | 'integrated' | 'semi_integrated';
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
  transmission: 'automatic' | 'manual';
  engine: 'diesel' | 'petrol' | 'hybrid' | 'electric';
  AC: boolean;
  kitchen: boolean;
  radio: boolean;
  TV: boolean;
  amenities: string;
  gallery: GalleryItem[];
}

export interface ReviewItem {
  id: string;
  camperId: string;
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
  createdAt: string;
}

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

export const fetchCamperById = async (
  camperId: string,
): Promise<CamperDetails> => {
  const response = await api.get<CamperDetails>(`/campers/${camperId}`);
  return response.data;
};

export const fetchCamperReviews = async (
  camperId: string,
): Promise<ReviewItem[]> => {
  const response = await api.get<ReviewItem[]>(`/campers/${camperId}/reviews`);
  return response.data;
};

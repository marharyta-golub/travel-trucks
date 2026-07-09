export interface Camper {
  id: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  description: string;
  form: 'alcove' | 'panelVan' | 'integrated' | 'semiIntegrated';
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
  transmission: 'automatic' | 'manual';
  engine: 'diesel' | 'petrol' | 'hybrid' | 'electric';
  amenities: (
    | 'ac'
    | 'bathroom'
    | 'kitchen'
    | 'tv'
    | 'radio'
    | 'refrigerator'
    | 'microwave'
    | 'gas'
    | 'water'
  )[];
  coverImage: string;
  totalReviews: number;
}

export interface CampersApiResponse {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  campers: Camper[];
}

export interface CamperQueryFilters {
  location?: string;
  form?: string;
  engine?: string;
  transmission?: string;
}

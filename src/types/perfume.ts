export type FragranceFamily = 'Floral' | 'Woody' | 'Amber' | 'Fresh';

export interface Perfume {
  id?: number;
  name: string;
  brand: string;
  inspired_by?: string;
  description?: string;
  is_private_blend?: boolean;
  fragrance_family: FragranceFamily;
  top_notes: string[];
  heart_notes: string[];
  base_notes: string[];
  image_url: string;
}

export interface FamilyWeight {
  Floral: number;
  Woody: number;
  Amber: number;
  Fresh: number;
}

export interface QuizOption {
  label: string;
  moodDescriptors: string[];
  weights: Partial<FamilyWeight>;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

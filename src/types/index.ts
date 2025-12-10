export interface PetAPI {
  id: string;
  name: string;
  species: string;
  mood: 'happy' | 'sad' | 'neutral' | 'excited' | 'tired';
  energy: number;
  level: number;
  avatar: string;
  isActive: boolean;
}

export type PetAction = 
  | 'FEED'
  | 'LEVEL_UP'
  | 'CHEER'
  | 'RESET'
  | 'ENERGY_DECREASE';

export interface PetState extends PetAPI {
  lastAction?: PetAction;
}

export type SpeciesFilter = 'all' | string;
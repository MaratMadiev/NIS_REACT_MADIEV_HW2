
import { PetState } from '../../types';
import { PetAPI as Pet } from '../../types';

export type PetActionType =
    | { type: 'FEED'; payload?: { amount?: number } }
    | { type: 'LEVEL_UP'; payload?: { bonusEnergy?: number } }
    | { type: 'CHEER'; payload?: { energyBoost?: number } }
    | { type: 'RESET'; payload: Pet }
    | { type: 'ENERGY_DECREASE'; payload?: { amount?: number; isAuto?: boolean } };


export const getMoodByEnergy = (energy: number): PetState['mood'] => {
  if (energy <= 20) return 'sad';
  if (energy <= 40) return 'tired';
  if (energy <= 60) return 'neutral';
  if (energy <= 80) return 'happy';
  return 'excited';
};

export const petReducer = (state: PetState, action: PetActionType): PetState => {
    switch (action.type) {
        case 'FEED': {
            const amount = action.payload?.amount || 20;
            const newEnergy = Math.min(100, state.energy + amount);
            const newMood = getMoodByEnergy(newEnergy);
            
            return {
                ...state,
                energy: newEnergy,
                mood: newMood,
                lastAction: 'FEED',
            };
        }

        case 'LEVEL_UP': {
            const bonusEnergy = action.payload?.bonusEnergy || 15;
            const newEnergy = Math.min(100, state.energy + bonusEnergy);
            const newMood = getMoodByEnergy(newEnergy);
            
            return {
                ...state,
                level: state.level + 1,
                energy: newEnergy,
                mood: newMood,
                lastAction: 'LEVEL_UP',
            };
        }

        case 'CHEER':
            return {
                ...state,
                mood: 'happy',
                lastAction: 'CHEER',
            };

        case 'RESET':
            return {
                ...action.payload,
                lastAction: 'RESET',
            };

        case 'ENERGY_DECREASE': {
            const amount = action.payload?.amount || 10;
            const newEnergy = Math.max(0, state.energy - amount);
            const newMood = getMoodByEnergy(newEnergy);
            const newIsActive = newEnergy > 0;

            return {
                ...state,
                energy: newEnergy,
                mood: newMood,
                isActive: newIsActive,
                lastAction: action.payload?.isAuto ? undefined : 'ENERGY_DECREASE',
            };
        }

        default:
            return state;
    }
};

export const getInitialPetState = (pet: Pet): PetState => ({
  ...pet,
  lastAction: undefined,
});

export const petActions = {
  feed: (amount?: number) => ({ 
    type: 'FEED' as const, 
    payload: { amount } 
  }),
  
  levelUp: (bonusEnergy?: number) => ({ 
    type: 'LEVEL_UP' as const, 
    payload: { bonusEnergy } 
  }),
  
  cheer: (energyBoost?: number) => ({ 
    type: 'CHEER' as const, 
    payload: { energyBoost } 
  }),
  
  reset: (pet: Pet) => ({ 
    type: 'RESET' as const, 
    payload: pet 
  }),
  
  decreaseEnergy: (amount?: number, isAuto?: boolean) => ({ 
    type: 'ENERGY_DECREASE' as const, 
    payload: { amount, isAuto } 
  }),
};
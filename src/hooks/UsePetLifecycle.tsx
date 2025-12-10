import { useEffect, useRef, useCallback, useState } from 'react';
import { PetState } from '../types';
import { PetActionType } from '../components/PetCard/petReducer';

interface UsePetLifecycleProps {
  petId: string;
  state: PetState;
  dispatch: React.Dispatch<PetActionType>;
  updatePet: (id: string, updates: Partial<PetState>) => void;
  logEnergyChange?: (petName: string, newEnergy: number, oldEnergy: number) => void;
}

export const usePetLifecycle = ({
  petId,
  state,
  dispatch,
  updatePet,
  logEnergyChange
}: UsePetLifecycleProps) => {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const prevEnergyRef = useRef(state.energy);
  const [isInitialized, setIsInitialized] = useState(false);
  
  const getMoodByEnergy = useCallback((energy: number): PetState['mood'] => {
    if (energy <= 20) return 'sad';
    if (energy <= 40) return 'tired';
    if (energy <= 60) return 'neutral';
    if (energy <= 80) return 'happy';
    return 'excited';
  }, []);


  const decreaseEnergy = useCallback((amount: number = 5) => {
    if (!state.isActive || state.energy <= 0) return;
    
    const oldEnergy = state.energy;
    const newEnergy = Math.max(0, oldEnergy - amount);
    const newMood = getMoodByEnergy(newEnergy);
    const newIsActive = newEnergy > 0;


    dispatch({
      type: 'ENERGY_DECREASE',
      payload: { amount, isAuto: true }
    });

    updatePet(petId, {
      energy: newEnergy,
      mood: newMood,
      isActive: newIsActive
    });

    if (logEnergyChange && newEnergy !== prevEnergyRef.current) {
      logEnergyChange(state.name, newEnergy, oldEnergy);
      prevEnergyRef.current = newEnergy;
    }

    return { newEnergy, newMood, newIsActive };
  }, [state.isActive, state.energy, state.name, petId, dispatch, updatePet, getMoodByEnergy, logEnergyChange]);

  // ИНИЦИАЛИЗАЦИЯ ПРИ МОНТИРОВАНИИ
  useEffect(() => {
    console.log(`[Timer Init] ${state.name}: Initializing lifecycle`);
    setIsInitialized(true);
    
    if (state.isActive && state.energy > 0) {
      console.log(`[Timer Start] ${state.name}: Starting timer`);
      startTimer();
    }
    
    return () => {
      console.log(`[Timer Cleanup] ${state.name}: Cleanup on unmount`);
      stopTimer();
    };
  }, []);

  useEffect(() => {
    if (!isInitialized) return;
    
    console.log(`[Timer Control] ${state.name}: isActive=${state.isActive}, energy=${state.energy}`);
    
    if (state.isActive && state.energy > 0) {
      if (!intervalRef.current) {
        console.log(`[Timer Start] ${state.name}: Starting timer (energy: ${state.energy})`);
        startTimer();
      }
    } else {
      if (intervalRef.current) {
        console.log(`[Timer Stop] ${state.name}: Stopping timer (energy: ${state.energy}, isActive: ${state.isActive})`);
        stopTimer();
      }
    }
    
  }, [state.isActive, state.energy, isInitialized]); 

  useEffect(() => {
    if (!isInitialized) return;
    
    const newMood = getMoodByEnergy(state.energy);
    if (newMood !== state.mood && state.energy > 0) {
      console.log(`[Mood Change] ${state.name}: ${state.mood} → ${newMood}`);
      updatePet(petId, { mood: newMood });
    }
  }, [state.energy, state.mood, petId, updatePet, getMoodByEnergy, isInitialized]);

  const startTimer = useCallback(() => {
    if (intervalRef.current) {
      stopTimer();
    }
    
    intervalRef.current = setInterval(() => {
      console.log(`[Timer Tick] ${state.name}: Decreasing energy`);
      decreaseEnergy();
    }, 15000); 
  }, [decreaseEnergy, state.name]);

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      console.log(`[Timer Stopped] ${state.name}: Timer cleared`);
    }
  }, [state.name]);

  return {
    decreaseEnergy,
    getMoodByEnergy,
    isInitialized,
    startTimer,
    stopTimer
  };
};
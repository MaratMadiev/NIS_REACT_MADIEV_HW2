import { useEventLogContext } from "../context/EventContext"
import { PetAction } from "../types";

export const useEventLog = () => {
    const { addEvent } = useEventLogContext();
    
    const logPetAction = (
        petName: string,
        action: string,
        details: string
    ) => {
        const msg = `${petName}: ${action}${details ? ', details: ' + details : ''}`
        addEvent(msg); 
    }

    const logSystemEvent = (msg: string) => {
        addEvent(`System: ${msg}`);    
    }

    const logMoodChange = (petName: string, newMood: string, oldMood: string) => {
        if (newMood !== oldMood) {
            addEvent(`${petName}: Mood changed from "${oldMood}" to "${newMood}"`);    
        }
    }

    const logEnergyChange = (petName: string, newEnergy: number, oldEnergy: number) => {
        const diff = newEnergy - oldEnergy;
        const sign = diff > 0 ? '+' : '';
        const diffFormatted = Math.abs(diff).toFixed(0);
        const reason = diff < 0 ? ' (autodecrease)' : '';
        
        addEvent(`${petName}: Энергия ${oldEnergy}% → ${newEnergy}% ${sign}${diffFormatted}%${reason}`);    
    }

    const logAutoDecrease = (petName: string, amount: number, newEnergy: number) => {
        addEvent(`${petName}: Timer's up, decresing energy from ${amount}% to ${newEnergy}%`);
    }

    const logStandardAction = (petName: string, action: PetAction) => {
        const actionMessages: Record<PetAction, string> = {
            'FEED': 'fed',
            'LEVEL_UP': 'lvl increased',
            'CHEER': 'cheered up',
            'RESET': 'reset',
            'ENERGY_DECREASE': 'energy decresed'
        };
    
        addEvent(`${petName}: ${actionMessages[action]}`);
    };
    
    return {
        logPetAction,
        logSystemEvent,
        logMoodChange,
        logEnergyChange,
        logAutoDecrease,
        logStandardAction,
    };
}
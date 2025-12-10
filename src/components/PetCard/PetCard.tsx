// components/PetCard/PetCard.tsx
import React, { useReducer, useCallback, useRef, useEffect, memo } from 'react';
import { Card, CardContent, Typography, LinearProgress, Box, Chip, Avatar, Alert } from '@mui/material';
import { Favorite, FlashOn, BatteryAlert } from '@mui/icons-material';
import { FeedButton, LevelUpButton, CheerButton, ResetButton } from '../PetActions/ActionButton.styled';
import { useEventLog } from '../../hooks/UseEventLog';
import { usePetLifecycle } from '../../hooks/UsePetLifecycle';
import { petReducer, getInitialPetState, petActions } from './petReducer';
import { PetAPI as Pet } from '../../types';
import styles from './PetCard.module.scss';

interface PetCardProps {
  pet: Pet;
  updatePet: (id: string, updates: Partial<Pet>) => void;
}

const PetCard: React.FC<PetCardProps> = memo(({ pet, updatePet }) => {
  const [state, dispatch] = useReducer(petReducer, pet, getInitialPetState);
  const { logStandardAction, logEnergyChange, logMoodChange } = useEventLog();
  const avatarRef = useRef<HTMLDivElement>(null);
  

  usePetLifecycle({
    petId: state.id,
    state,
    dispatch,
    updatePet: (id, updates) => updatePet(id, updates),
    logEnergyChange: (petName, newEnergy, oldEnergy) => {
      if (newEnergy !== oldEnergy) {
        logEnergyChange(petName, newEnergy, oldEnergy);
      }
    }
  });

  useEffect(() => {
    if (avatarRef.current) {
      const img = avatarRef.current.querySelector('img');
      if (img) {
        const enter = () => img.style.transform = 'scale(1.1) rotate(5deg)';
        const leave = () => img.style.transform = 'scale(1) rotate(0deg)';
        img.addEventListener('mouseenter', enter);
        img.addEventListener('mouseleave', leave);
        return () => {
          img.removeEventListener('mouseenter', enter);
          img.removeEventListener('mouseleave', leave);
        };
      }
    }
  }, []);

  const handleFeed = useCallback(() => {
    const oldEnergy = state.energy;
    const newEnergy = Math.min(100, state.energy + 20);
    
    dispatch(petActions.feed(20));
    updatePet(state.id, { energy: newEnergy });
    logStandardAction(state.name, 'FEED');
    logEnergyChange(state.name, newEnergy, oldEnergy);
  }, [state.id, state.name, state.energy, updatePet, logStandardAction, logEnergyChange]);

  const handleLevelUp = useCallback(() => {
    const newEnergy = Math.min(100, state.energy + 15); // При повышении уровня добавляем энергии
    dispatch(petActions.levelUp());
    updatePet(state.id, { 
      level: state.level + 1,
      energy: newEnergy
    });
    logStandardAction(state.name, 'LEVEL_UP');
    logEnergyChange(state.name, newEnergy, state.energy);
  }, [state.id, state.name, state.level, state.energy, updatePet, logStandardAction, logEnergyChange]);

  const handleCheer = useCallback(() => {
    const oldMood = state.mood;
    dispatch(petActions.cheer());
    updatePet(state.id, { mood: 'happy' });
    logStandardAction(state.name, 'CHEER');
    if (oldMood !== 'happy') {
      logMoodChange(state.name, 'happy', oldMood);
    }
  }, [state.id, state.name, state.mood, updatePet, logStandardAction, logMoodChange]);

const handleReset = useCallback(() => {
  const resetData = {
    ...pet,
    isActive: true,
    energy: 50     
  };
  
  dispatch(petActions.reset(resetData));
  
  updatePet(state.id, resetData);
  
  logStandardAction(state.name, 'RESET');
  
  // Логируем изменения
  if (state.energy !== resetData.energy) {
    logEnergyChange(state.name, resetData.energy, state.energy);
  }
  if (state.mood !== resetData.mood) {
    logMoodChange(state.name, resetData.mood, state.mood);
  }
}, [state.id, state.name, state.energy, state.mood, pet, updatePet, logStandardAction, logEnergyChange, logMoodChange]);

// Динамические стили
  const cardStyle: React.CSSProperties = {
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    border: '2px solid',
    borderColor: state.mood === 'happy' ? '#ffeb3b' : 
                state.mood === 'sad' ? '#2196f3' : 
                state.mood === 'excited' ? '#ff5722' : 
                state.mood === 'tired' ? '#9e9e9e' : '#e0e0e0',
  };

  if (!state.isActive) {
    return (
      <Card className={styles.petCard} style={cardStyle}>
        <CardContent>
          <Box display="flex" alignItems="center" mb={2}>
            <div ref={avatarRef}>
              <Avatar 
                src={state.avatar} 
                sx={{ 
                  width: 60, 
                  height: 60,
                  filter: 'grayscale(0.8)',
                  opacity: 0.7
                }} 
              />
            </div>
            <Box ml={2}>
              <Typography variant="h6" color="text.secondary">
                {state.name} (отдыхает)
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Энергия на нуле ⏳
              </Typography>
            </Box>
          </Box>
          <Alert severity="info" sx={{ mb: 2 }}>
            Питомец устал. Нужно разбудить!
          </Alert>
          <ResetButton 
            fullWidth 
            onClick={handleReset} 
            startIcon={<FlashOn />}
          >
            Разбудить и восстановить
          </ResetButton>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={styles.petCard} style={cardStyle}>
      <CardContent>
        <Box display="flex" alignItems="center" mb={3}>
          <div ref={avatarRef}>
            <Avatar 
              src={state.avatar} 
              sx={{ 
                width: 80, 
                height: 80,
                animation: state.energy <= 20 ? 'pulse 1.5s infinite' : 'none'
              }} 
            />
          </div>
          <Box ml={2}>
            <Typography variant="h6">{state.name}</Typography>
            <Box mt={1}>
              <Chip 
                label={state.species} 
                size="small" 
                color="primary" 
                sx={{ mr: 1 }} 
              />
              <Chip 
                label={`Ур. ${state.level}`} 
                size="small" 
                variant="outlined" 
              />
            </Box>
          </Box>
        </Box>

        <Box mb={3}>
          <Typography variant="body2" display="flex" alignItems="center" mb={1}>
            Настроение: 
            <Chip 
              label={state.mood} 
              size="small" 
              sx={{ 
                ml: 1,
                backgroundColor: state.mood === 'happy' ? '#fff3cd' :
                                state.mood === 'sad' ? '#d1ecf1' :
                                state.mood === 'excited' ? '#f8d7da' :
                                state.mood === 'tired' ? '#e2e3e5' : '#d4edda',
                color: state.mood === 'happy' ? '#856404' :
                      state.mood === 'sad' ? '#0c5460' :
                      state.mood === 'excited' ? '#721c24' :
                      state.mood === 'tired' ? '#383d41' : '#155724'
              }}
            />
          </Typography>
          
          <Typography variant="body2" mt={2} mb={1}>
            Энергия: {state.energy}%
            {state.energy <= 20 && (
              <Chip 
                label="Низкая!" 
                size="small" 
                color="warning" 
                sx={{ ml: 1, fontSize: '0.7rem' }} 
              />
            )}
          </Typography>
          
          <LinearProgress 
            variant="determinate" 
            value={state.energy} 
            sx={{ 
              mt: 1, 
              height: 8, 
              borderRadius: 4,
              backgroundColor: '#e0e0e0',
              '& .MuiLinearProgress-bar': {
                backgroundColor: state.energy > 60 ? '#4caf50' :
                                state.energy > 30 ? '#ff9800' : '#f44336'
              }
            }} 
          />
          
          {state.energy <= 20 && (
            <Alert 
              severity="warning" 
              icon={<BatteryAlert />} 
              sx={{ 
                mt: 1,
                animation: 'pulse 1.5s infinite'
              }}
            >
              Низкая энергия! Питомец скоро устанет
            </Alert>
          )}
        </Box>

        <Box display="flex" flexDirection="column" gap={1}>
          <FeedButton 
            fullWidth 
            onClick={handleFeed} 
            disabled={state.energy >= 100}
          >
            🍖 Покормить (+20 энергии)
          </FeedButton>
          
          <LevelUpButton 
            fullWidth 
            onClick={handleLevelUp}
          >
            ⬆️ Повысить уровень (+15 энергии)
          </LevelUpButton>
          
          <CheerButton 
            fullWidth 
            onClick={handleCheer} 
            startIcon={<Favorite />}
          >
            Подбодрить (сделать счастливым)
          </CheerButton>
          
          <ResetButton 
            fullWidth 
            onClick={handleReset}
          >
            🔄 Сбросить до начального состояния
          </ResetButton>
        </Box>

        <Typography 
          variant="caption" 
          color="text.secondary" 
          sx={{ 
            display: 'block', 
            mt: 2, 
            textAlign: 'center',
            fontStyle: 'italic'
          }}
        >
          ⚡ Энергия автоматически уменьшается каждые 15 секунд
        </Typography>
      </CardContent>
    </Card>
  );
});

PetCard.displayName = 'PetCard';
export default PetCard;
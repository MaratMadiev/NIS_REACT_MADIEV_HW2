import React, { useState, useEffect, useMemo } from 'react';
import {
  Container,
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Skeleton,
  Alert,
  Button,
  IconButton,
  Chip,
  Paper,
} from '@mui/material';
import { Grid } from '@mui/material'; // ИЗМЕНЕНО ИМПОРТ
import {
  Refresh as RefreshIcon,
  FilterList as FilterIcon,
  Event as EventIcon,
  Pets as PetsIcon,
} from '@mui/icons-material';
import PetCard from '../components/PetCard/PetCard';
import EventLog from '../components/EventLog/EventLog';
import { useEventLogContext } from '../context/EventContext';
import { PetAPI as Pet, SpeciesFilter } from '../types';
import '../styles/global.scss';

// Моковые данные
import mockPetsData from '../data/mock.json';
const mockdataTyped = mockPetsData.map(pet => (pet as Pet)) 

const Dashboard: React.FC = () => {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [speciesFilter, setSpeciesFilter] = useState<SpeciesFilter>('all');
  const [logOpen, setLogOpen] = useState(false);
  
  const { addEvent } = useEventLogContext();

  // Загрузка данных
  useEffect(() => {
    const loadPets = async () => {
      setLoading(true);
      try {
        // задержка
        await new Promise(resolve => setTimeout(resolve, 1500));
        setPets(mockdataTyped);
        addEvent('Система: Данные питомцев загружены');
      } catch {
        setPets(mockdataTyped);
        addEvent('Система: Используем демо-данные');
      } finally {
        setLoading(false);
      }
    };
    loadPets();
  }, [addEvent]);

  // Обновление питомца
  const updatePet = (id: string, updates: Partial<Pet>) => {
    setPets(prev => prev.map(pet => 
      pet.id === id ? { ...pet, ...updates } : pet
    ));
  };


  const speciesList = useMemo(() => {
    const species = pets.map(pet => pet.species);
    return ['all', ...Array.from(new Set(species))];
  }, [pets]);


  const filteredPets = useMemo(() => {
    if (speciesFilter === 'all') return pets;
    return pets.filter(pet => pet.species === speciesFilter);
  }, [pets, speciesFilter]);


  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setPets(mockdataTyped);
      setLoading(false);
      addEvent('Система: Данные обновлены');
    }, 1000);
  };

  const handleFilterChange = (event: any) => {
    setSpeciesFilter(event.target.value);
    addEvent(`Фильтр: ${event.target.value === 'all' ? 'Все виды' : event.target.value}`);
  };


  const renderSkeletons = () => {
    return [1, 2, 3].map((key) => (
      <Grid size={{ xs: 12, sm: 6, md: 4 }} key={key}>
        <Paper sx={{ p: 3, height: '400px' }}>
          <Skeleton variant="circular" width={80} height={80} sx={{ mb: 2 }} />
          <Skeleton variant="text" sx={{ fontSize: '1.5rem', mb: 1 }} />
          <Skeleton variant="text" width="60%" sx={{ mb: 2 }} />
          <Skeleton variant="rectangular" height={100} sx={{ mb: 2, borderRadius: 1 }} />
          <Skeleton variant="rectangular" height={40} sx={{ borderRadius: 1 }} />
        </Paper>
      </Grid>
    ));
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5', p: 3 }}>
      {/* Шапка */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <PetsIcon sx={{ fontSize: 40, color: 'primary.main' }} />
            <Typography variant="h4" fontWeight="bold">
              Кибер-Зоопарк 2077
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<EventIcon />}
            onClick={() => setLogOpen(true)}
          >
            Лог событий
          </Button>
        </Box>

        {/* Панель управления */}
        <Paper sx={{ p: 2, mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Chip 
                icon={<PetsIcon />} 
                label={`Питомцев: ${pets.length}`}
                color="primary"
              />
              <Chip 
                label={`Активных: ${pets.filter(p => p.isActive).length}`}
                color="success"
              />
            </Box>
            
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <FormControl size="small" sx={{ minWidth: 200 }}>
                <InputLabel>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <FilterIcon fontSize="small" />
                    Фильтр по виду
                  </Box>
                </InputLabel>
                <Select
                  value={speciesFilter}
                  label="Фильтр по виду"
                  onChange={handleFilterChange}
                >
                  <MenuItem value="all">Все виды</MenuItem>
                  {speciesList
                    .filter(s => s !== 'all')
                    .map(species => (
                      <MenuItem key={species} value={species}>
                        {species}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              
              <IconButton onClick={handleRefresh} disabled={loading}>
                <RefreshIcon />
              </IconButton>
            </Box>
          </Box>
        </Paper>
      </Box>

      {/* Сетка питомцев */}
      <Container maxWidth="lg">
        <Grid container={true} spacing={3}>
          {loading ? (
            renderSkeletons()
          ) : filteredPets.length === 0 ? (
            <Grid size={{ xs: 12 }}>
              <Alert severity="info">
                Нет питомцев по выбранному фильтру
              </Alert>
            </Grid>
          ) : (
            filteredPets.map(pet => (
              // ИЗМЕНЕНО: удален item, использован size вместо xs, sm, md
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={pet.id}>
                <PetCard pet={pet} updatePet={updatePet} />
              </Grid>
            ))
          )}
        </Grid>
        
        {!loading && filteredPets.length > 0 && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 4, textAlign: 'center' }}>
            Показано {filteredPets.length} из {pets.length} питомцев
          </Typography>
        )}
      </Container>

      {/* Лог событий */}
      <EventLog open={logOpen} onClose={() => setLogOpen(false)} />
    </Box>
  );
};

export default Dashboard;
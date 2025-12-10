import React from 'react';
import { Drawer, Box, Typography, IconButton, List, ListItem, Button } from '@mui/material';
import { Close, Delete } from '@mui/icons-material';
import { useEventLogContext } from '../../context/EventContext';

interface EventLogProps {
  open: boolean;
  onClose: () => void;
}

const EventLog: React.FC<EventLogProps> = ({ open, onClose }) => {
  const { events, clearEvents } = useEventLogContext();

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 300, p: 2 }}>
        {/* Шапка */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">Лог событий</Typography>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </Box>

        {/* Кнопка очистки */}
        {events.length > 0 && (
          <Button
            fullWidth
            variant="outlined"
            startIcon={<Delete />}
            onClick={clearEvents}
            sx={{ mb: 2 }}
          >
            Очистить ({events.length})
          </Button>
        )}

        {/* Список событий */}
        {events.length === 0 ? (
          <Typography color="textSecondary" align="center" sx={{ mt: 4 }}>
            Событий пока нет
          </Typography>
        ) : (
          <List sx={{ maxHeight: '80vh', overflow: 'auto' }}>
            {events.map((event, index) => (
              <ListItem key={index} sx={{ flexDirection: 'column', alignItems: 'flex-start', py: 1 }}>
                <Typography variant="body2">{event.split('] ')[1]}</Typography>
                <Typography variant="caption" color="textSecondary">
                  {event.match(/\[(.*?)\]/)?.[1]}
                </Typography>
              </ListItem>
            ))}
          </List>
        )}
      </Box>
    </Drawer>
  );
};

export default EventLog;
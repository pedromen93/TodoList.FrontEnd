import React from 'react';
import {
  Show,
  SimpleShowLayout,
  TextField,
  DateField,
  BooleanField,
  useRecordContext,
  TopToolbar,
  EditButton,
  DeleteButton,
  ListButton
} from 'react-admin';
import { Typography, Box, Paper, Chip, Divider } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';

const ShowTitle = () => {
  const record = useRecordContext();
  return (
    <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
      Detalles de la Tarea: {record ? `"${record.title}"` : ''}
    </Typography>
  );
};

const TaskShowActions = () => (
  <TopToolbar>
    <ListButton label="Volver" />
    <EditButton />
    <DeleteButton />
  </TopToolbar>
);

const PriorityField = () => {
  const record = useRecordContext();
  if (!record) return null;
  
  let color = 'default';
  let label = record.priority || 'media';
  
  switch (label.toLowerCase()) {
    case 'alta':
      color = 'error';
      break;
    case 'media':
      color = 'warning';
      break;
    case 'baja':
      color = 'success';
      break;
    default:
      color = 'default';
  }
  
  return (
    <Chip 
      label={label.charAt(0).toUpperCase() + label.slice(1)} 
      color={color} 
      size="small" 
      sx={{ fontWeight: 'bold' }}
    />
  );
};

const StatusField = () => {
  const record = useRecordContext();
  if (!record) return null;
  
  return (
    <Box display="flex" alignItems="center">
      {record.completed ? (
        <>
          <CheckCircleIcon color="success" sx={{ mr: 1 }} />
          <Typography variant="body1" color="success.main" fontWeight="bold">
            Completada
          </Typography>
        </>
      ) : (
        <>
          <PendingIcon color="warning" sx={{ mr: 1 }} />
          <Typography variant="body1" color="warning.main" fontWeight="bold">
            Pendiente
          </Typography>
        </>
      )}
    </Box>
  );
};

export const TaskShow = () => {
  return (
    <Show title={<ShowTitle />} actions={<TaskShowActions />}>
      <Box sx={{ p: 2 }}>
        <Paper elevation={3} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
          <Typography variant="h6" color="primary" gutterBottom>
            Información General
          </Typography>
          <Divider sx={{ mb: 2 }} />
          
          <SimpleShowLayout>
            <TextField source="title" label="Título" sx={{ '& .RaLabeled-label': { fontWeight: 'bold' } }} />
            <TextField source="description" label="Descripción" sx={{ '& .RaLabeled-label': { fontWeight: 'bold' } }} />
            <DateField source="dueDate" label="Fecha Límite" showTime sx={{ '& .RaLabeled-label': { fontWeight: 'bold' } }} />
            
            <Box display="flex" gap={4} mt={2}>
              <Box>
                <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                  Prioridad
                </Typography>
                <PriorityField />
              </Box>
              
              <Box>
                <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                  Estado
                </Typography>
                <StatusField />
              </Box>
            </Box>
          </SimpleShowLayout>
        </Paper>
        
        <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
          <Typography variant="h6" color="primary" gutterBottom>
            Información del Sistema
          </Typography>
          <Divider sx={{ mb: 2 }} />
          
          <SimpleShowLayout>
            <TextField source="id" label="ID" sx={{ '& .RaLabeled-label': { fontWeight: 'bold' } }} />
            <DateField source="createdAt" label="Fecha de Creación" showTime sx={{ '& .RaLabeled-label': { fontWeight: 'bold' } }} />
            <DateField source="updatedAt" label="Última Actualización" showTime sx={{ '& .RaLabeled-label': { fontWeight: 'bold' } }} />
          </SimpleShowLayout>
        </Paper>
      </Box>
    </Show>
  );
};
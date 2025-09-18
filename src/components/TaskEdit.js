import React from 'react';
import {
  Edit,
  SimpleForm,
  TextInput,
  BooleanInput,
  SelectInput,
  DateTimeInput,
  required,
  minLength,
  maxLength,
  useRecordContext
} from 'react-admin';
import { Typography, Box, Paper } from '@mui/material';

const validateTitle = [
  required('El título es obligatorio'),
  minLength(3, 'El título debe tener al menos 3 caracteres'),
  maxLength(100, 'El título no puede tener más de 100 caracteres')
];

const validateDescription = [
  maxLength(500, 'La descripción no puede tener más de 500 caracteres')
];

const EditTitle = () => {
  const record = useRecordContext();
  return (
    <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
      Editar Tarea: {record ? `"${record.title}"` : ''}
    </Typography>
  );
};

// Componente principal para editar tareas
export const TaskEdit = () => {
  return (
    <Edit title={<EditTitle />} mutationMode="optimistic">
      <SimpleForm>
        <Paper elevation={2} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2, color: 'primary.main' }}>
            Información de la Tarea
          </Typography>
          
          <Box display="flex" flexDirection="column" gap={2}>
            <TextInput
              source="title"
              label="Título"
              validate={validateTitle}
              fullWidth
              helperText="Ingrese un título descriptivo para la tarea"
            />
            
            <TextInput
              source="description"
              label="Descripción"
              validate={validateDescription}
              multiline
              rows={4}
              fullWidth
              helperText="Describa los detalles de la tarea (opcional)"
            />
            
            <SelectInput
              source="priority"
              label="Prioridad"
              choices={[
                { id: 'baja', name: 'Baja' },
                { id: 'media', name: 'Media' },
                { id: 'alta', name: 'Alta' },
              ]}
              fullWidth
            />
            
            <DateTimeInput
              source="dueDate"
              label="Fecha Límite"
              fullWidth
              helperText="Seleccione la fecha y hora límite para completar la tarea"
            />
            
            <BooleanInput
              source="completed"
              label="Completada"
              fullWidth
            />
          </Box>
        </Paper>
        
        <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2, color: 'primary.main' }}>
            Información del Sistema
          </Typography>
          
          <Box display="flex" flexDirection="column" gap={2}>
            <TextInput source="id" disabled fullWidth />
            <TextInput source="createdAt" disabled fullWidth />
          </Box>
        </Paper>
      </SimpleForm>
    </Edit>
  );
};
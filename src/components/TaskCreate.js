import React from 'react';
import {
  Create,
  SimpleForm,
  TextInput,
  BooleanInput,
  SelectInput,
  DateTimeInput,
  required,
  minLength,
  maxLength
} from 'react-admin';
import { Typography, Box } from '@mui/material';

const validateTitle = [
  required('El título es obligatorio'),
  minLength(3, 'El título debe tener al menos 3 caracteres'),
  maxLength(100, 'El título no puede tener más de 100 caracteres')
];

const validateDescription = [
  maxLength(500, 'La descripción no puede tener más de 500 caracteres')
];

const CreateTitle = () => (
  <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
    Crear Nueva Tarea
  </Typography>
);

// Componente principal para crear tareas
export const TaskCreate = () => {
  return (
    <Create title={<CreateTitle />} redirect="list">
      <SimpleForm>
        <Box sx={{ p: 1 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2, color: 'primary.main' }}>
            Información de la Tarea
          </Typography>
          
          <TextInput
            source="title"
            label="Título"
            validate={validateTitle}
            fullWidth
            helperText="Ingrese un título descriptivo para la tarea"
            sx={{ mb: 2 }}
          />
          
          <TextInput
            source="description"
            label="Descripción"
            validate={validateDescription}
            multiline
            rows={4}
            fullWidth
            helperText="Describa los detalles de la tarea (opcional)"
            sx={{ mb: 2 }}
          />
          
          <SelectInput
            source="priority"
            label="Prioridad"
            choices={[
              { id: 'baja', name: 'Baja' },
              { id: 'media', name: 'Media' },
              { id: 'alta', name: 'Alta' },
            ]}
            defaultValue="media"
            fullWidth
            sx={{ mb: 2 }}
          />
          
          <DateTimeInput
            source="dueDate"
            label="Fecha Límite"
            fullWidth
            helperText="Seleccione la fecha y hora límite para completar la tarea"
            sx={{ mb: 2 }}
          />
          
          <BooleanInput
            source="completed"
            label="Completada"
            defaultValue={false}
            sx={{ mb: 2 }}
          />
        </Box>
      </SimpleForm>
    </Create>
  );
};
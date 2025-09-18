import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  BooleanField,
  DateField,
  EditButton,
  ShowButton,
  DeleteButton,
  FunctionField,
  FilterButton,
  CreateButton,
  ExportButton,
  TopToolbar,
  TextInput,
  BooleanInput,
  SelectInput,
  DateInput
} from 'react-admin';
import { Chip, Box } from '@mui/material';

const TaskFilters = [
  <TextInput source="title" label="Buscar por título" alwaysOn />,
  <BooleanInput source="completed" label="Completada" />,
  <SelectInput 
    source="priority" 
    label="Prioridad" 
    choices={[
      { id: 'baja', name: 'Baja' },
      { id: 'media', name: 'Media' },
      { id: 'alta', name: 'Alta' },
    ]}
  />,
  <DateInput source="dueDate" label="Fecha Límite" />,
];

const TaskListActions = () => (
  <TopToolbar>
    <FilterButton />
    <CreateButton />
    <ExportButton />
  </TopToolbar>
);

export const TaskList = () => {
  return (
    <List 
      filters={TaskFilters}
      actions={<TaskListActions />}
      sort={{ field: 'id', order: 'DESC' }}
      perPage={10}
      title="Lista de Tareas"
    >
      <Datagrid bulkActionButtons={false} sx={{ '& .RaDatagrid-headerCell': { fontWeight: 'bold' } }}>
        <TextField source="id" label="ID" />
        <TextField source="title" label="Título" />
        
        {/* Campo personalizado para mostrar la prioridad con un chip de color */}
        <FunctionField
          label="Prioridad"
          render={(record) => {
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
                variant="outlined"
              />
            );
          }}
        />
        
        {/* Campo personalizado para mostrar el estado con un chip de color */}
        <FunctionField
          label="Estado"
          render={(record) => {
            return (
              <Chip 
                label={record.completed ? 'Completada' : 'Pendiente'} 
                color={record.completed ? 'success' : 'warning'} 
                size="small"
                variant={record.completed ? 'filled' : 'outlined'}
              />
            );
          }}
        />
        
        <DateField source="dueDate" label="Fecha Límite" showTime />
        <DateField source="createdAt" label="Fecha de Creación" showTime />
        
        {/* Botones de acción */}
        <Box display="flex" gap={1}>
          <ShowButton label="" />
          <EditButton label="" />
          <DeleteButton label="" />
        </Box>
      </Datagrid>
    </List>
  );
};
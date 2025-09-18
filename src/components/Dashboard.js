import React from 'react';
import { Card, CardContent, Typography, Box, Grid, Paper } from '@mui/material';
import { useGetList } from 'react-admin';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import AssignmentLateIcon from '@mui/icons-material/AssignmentLate';

const Dashboard = () => {
  const { data, isLoading } = useGetList('tasks', {
    pagination: { page: 1, perPage: 100 },
    sort: { field: 'id', order: 'DESC' }
  });

  if (isLoading) {
    return <Typography variant="h6">Cargando...</Typography>;
  }

  const tasks = data || [];
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = tasks.length - completedTasks;
  const urgentTasks = tasks.filter(task => !task.completed && task.priority === 'alta').length;

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#2196f3', mb: 4 }}>
        Panel de Control de Tareas
      </Typography>

      <Grid container spacing={4} sx={{ mb: 5 }}>
        <Grid item xs={12} md={4}>
          <Paper 
            elevation={3} 
            sx={{ 
              p: 3, 
              borderRadius: 4, 
              height: '100%',
              background: 'linear-gradient(45deg, #2196f3 30%, #21CBF3 90%)',
              color: 'white'
            }}
          >
            <Box display="flex" alignItems="center">
              <PendingIcon sx={{ fontSize: 40, mr: 2 }} />
              <Box>
                <Typography variant="h3">{pendingTasks}</Typography>
                <Typography variant="h6">Tareas Pendientes</Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper 
            elevation={3} 
            sx={{ 
              p: 3, 
              borderRadius: 4, 
              height: '100%',
              background: 'linear-gradient(45deg, #4CAF50 30%, #8BC34A 90%)',
              color: 'white'
            }}
          >
            <Box display="flex" alignItems="center">
              <CheckCircleIcon sx={{ fontSize: 40, mr: 2 }} />
              <Box>
                <Typography variant="h3">{completedTasks}</Typography>
                <Typography variant="h6">Tareas Completadas</Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper 
            elevation={3} 
            sx={{ 
              p: 3, 
              borderRadius: 4, 
              height: '100%',
              background: 'linear-gradient(45deg, #FF9800 30%, #FFC107 90%)',
              color: 'white'
            }}
          >
            <Box display="flex" alignItems="center">
              <AssignmentLateIcon sx={{ fontSize: 40, mr: 2 }} />
              <Box>
                <Typography variant="h3">{urgentTasks}</Typography>
                <Typography variant="h6">Tareas Urgentes</Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Sección de tareas recientes */}
      <Card sx={{ borderRadius: 3, mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
            Tareas Recientes
          </Typography>
          
          {tasks.length === 0 ? (
            <Typography variant="body1">No hay tareas disponibles.</Typography>
          ) : (
            <Box>
              {tasks.slice(0, 5).map(task => (
                <Paper 
                  key={task.id} 
                  sx={{ 
                    p: 2, 
                    mb: 2, 
                    borderLeft: task.completed ? 
                      '4px solid #4CAF50' : 
                      task.priority === 'alta' ? 
                        '4px solid #FF9800' : 
                        '4px solid #2196f3',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <Box>
                    <Typography variant="h6">{task.title}</Typography>
                    <Typography variant="body2" color="textSecondary">
                      {task.description && task.description.substring(0, 100)}
                      {task.description && task.description.length > 100 ? '...' : ''}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        bgcolor: task.completed ? '#4CAF50' : '#FF9800', 
                        color: 'white', 
                        px: 1, 
                        py: 0.5, 
                        borderRadius: 1 
                      }}
                    >
                      {task.completed ? 'Completada' : 'Pendiente'}
                    </Typography>
                  </Box>
                </Paper>
              ))}
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Mensaje motivacional */}
      <Paper 
        elevation={0} 
        sx={{ 
          p: 3, 
          borderRadius: 3, 
          bgcolor: '#f5f8ff', 
          border: '1px dashed #2196f3',
          textAlign: 'center'
        }}
      >
        <Typography variant="h6" color="primary" gutterBottom>
          ¡Organiza tu día y aumenta tu productividad!
        </Typography>
        <Typography variant="body1">
          Utiliza esta aplicación para gestionar tus tareas diarias de manera eficiente.
        </Typography>
      </Paper>
    </Box>
  );
};

export default Dashboard;
import './App.css';
import { Admin, Resource } from 'react-admin';
import { TaskList } from './components/TaskList';
import { TaskEdit } from './components/TaskEdit';
import { TaskCreate } from './components/TaskCreate';
import { TaskShow } from './components/TaskShow';
import Dashboard from './components/Dashboard';
import TaskIcon from '@mui/icons-material/CheckCircle';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import dataProvider from './services/api';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2196f3',
    },
    secondary: {
      main: '#ff9800',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Admin 
        dashboard={Dashboard}
        dataProvider={dataProvider}
        title="TodoList App"
      >
        <Resource 
          name="tasks" 
          list={TaskList} 
          edit={TaskEdit} 
          create={TaskCreate} 
          show={TaskShow}
          icon={TaskIcon}
          options={{ label: 'Tareas' }}
        />
      </Admin>
    </ThemeProvider>
  );
}

export default App;

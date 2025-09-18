import { fetchUtils } from 'react-admin';
import { stringify } from 'query-string';

const apiUrl = '/api';
const httpClient = fetchUtils.fetchJson;

export const dataProvider = {
  getList: async (resource, params) => {
    const { page, perPage } = params.pagination;
    const { field, order } = params.sort;
    
    const query = {
      sort: JSON.stringify([field, order]),
      range: JSON.stringify([(page - 1) * perPage, page * perPage - 1]),
      filter: JSON.stringify(params.filter),
    };
    
    const url = `${apiUrl}/${resource}?${stringify(query)}`;
    
    try {
      const { json } = await httpClient(url);
      
      const adaptedData = Array.isArray(json) ? 
        json.map(item => ({
          id: item.id,
          title: item.titulo,
          description: item.descripcion,
          status: item.estado,
          completed: item.estado === 'completada',
          createdAt: item.fecha_creacion,
          dueDate: item.fecha_limite,
          priority: item.prioridad
        })) : [];
      
      return {
        data: adaptedData,
        total: json.length,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      throw error;
    }
  },

  getOne: async (resource, params) => {
    const url = `${apiUrl}/${resource}/${params.id}`;
    try {
      const { json } = await httpClient(url);
      
      return { 
        data: { 
          id: json.id,
          title: json.titulo,
          description: json.descripcion,
          status: json.estado,
          completed: json.estado === 'completada',
          createdAt: json.fecha_creacion,
          dueDate: json.fecha_limite,
          priority: json.prioridad
        } 
      };
    } catch (error) {
      console.error('Error fetching single record:', error);
      throw error;
    }
  },

  getMany: async (resource, params) => {
    const query = {
      filter: JSON.stringify({ id: params.ids }),
    };
    const url = `${apiUrl}/${resource}?${stringify(query)}`;
    try {
      const { json } = await httpClient(url);
      return {
        data: json,
      };
    } catch (error) {
      console.error('Error fetching multiple records:', error);
      throw error;
    }
  },

  getManyReference: async (resource, params) => {
    const { page, perPage } = params.pagination;
    const { field, order } = params.sort;
    
    const query = {
      sort: JSON.stringify([field, order]),
      range: JSON.stringify([(page - 1) * perPage, page * perPage - 1]),
      filter: JSON.stringify({
        ...params.filter,
        [params.target]: params.id,
      }),
    };
    
    const url = `${apiUrl}/${resource}?${stringify(query)}`;
    try {
      const { json } = await httpClient(url);
      return {
        data: json,
        total: json.length,
      };
    } catch (error) {
      console.error('Error fetching reference data:', error);
      throw error;
    }
  },

  create: async (resource, params) => {
    const adaptedData = {
      titulo: params.data.title,
      descripcion: params.data.description,
      estado: params.data.completed ? 'completada' : 'pendiente',
      fecha_limite: params.data.dueDate,
      prioridad: params.data.priority || 'baja'
    };
    
    const url = `${apiUrl}/${resource}`;
    try {
      const { json } = await httpClient(url, {
        method: 'POST',
        body: JSON.stringify(adaptedData),
      });
      
      return { 
        data: { 
          id: json.id,
          title: json.titulo,
          description: json.descripcion,
          status: json.estado,
          completed: json.estado === 'completada',
          createdAt: json.fecha_creacion,
          dueDate: json.fecha_limite,
          priority: json.prioridad
        } 
      };
    } catch (error) {
      console.error('Error creating record:', error);
      throw error;
    }
  },

  update: async (resource, params) => {
    const adaptedData = {
      titulo: params.data.title,
      descripcion: params.data.description,
      estado: params.data.completed ? 'completada' : 'pendiente',
      fecha_limite: params.data.dueDate,
      prioridad: params.data.priority
    };
    
    const url = `${apiUrl}/${resource}/${params.id}`;
    try {
      const { json } = await httpClient(url, {
        method: 'PUT',
        body: JSON.stringify(adaptedData),
      });
      
      return { 
        data: { 
          id: json.id,
          title: json.titulo,
          description: json.descripcion,
          status: json.estado,
          completed: json.estado === 'completada',
          createdAt: json.fecha_creacion,
          dueDate: json.fecha_limite,
          priority: json.prioridad
        } 
      };
    } catch (error) {
      console.error('Error updating record:', error);
      throw error;
    }
  },

  updateMany: async (resource, params) => {
    const responses = await Promise.all(
      params.ids.map(id =>
        httpClient(`${apiUrl}/${resource}/${id}`, {
          method: 'PUT',
          body: JSON.stringify(params.data),
        })
      )
    );
    return { data: params.ids };
  },

  delete: async (resource, params) => {
    const url = `${apiUrl}/${resource}/${params.id}`;
    try {
      const { json } = await httpClient(url, {
        method: 'DELETE',
      });
      return {
        data: json,
      };
    } catch (error) {
      console.error('Error deleting record:', error);
      throw error;
    }
  },

  deleteMany: async (resource, params) => {
    const responses = await Promise.all(
      params.ids.map(id =>
        httpClient(`${apiUrl}/${resource}/${id}`, {
          method: 'DELETE',
        })
      )
    );
    return { data: params.ids };
  },
};

export default dataProvider;
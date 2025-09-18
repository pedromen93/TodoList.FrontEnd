# 📝 Frontend TodoList - React Admin

Una aplicación web moderna para gestión de tareas construida con React Admin, Material-UI y React 19.

## 🚀 Características

- ✅ **CRUD completo** de tareas (Crear, Leer, Actualizar, Eliminar)
- 📅 **Gestión de fechas límite** con formato yyyy-mm-dd hh24:mi:ss
- 🎯 **Sistema de prioridades** (Alta, Media, Baja)
- ✔️ **Control de estado** (Completada/Pendiente)
- 🔍 **Filtros avanzados** por título, estado, prioridad y fecha límite
- 📱 **Interfaz responsive** con Material-UI
- 🎨 **Dashboard moderno** con React Admin

## 🛠️ Tecnologías Utilizadas

- **React 19** - Biblioteca de JavaScript para interfaces de usuario
- **React Admin 5.11.2** - Framework para paneles de administración
- **Material-UI 7.3.2** - Componentes de interfaz de usuario
- **Emotion** - Biblioteca de CSS-in-JS
- **React Scripts 5.0.1** - Herramientas de desarrollo

## 📋 Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 16 o superior)
- **npm** (viene incluido con Node.js)
- **Git** (para control de versiones)

### Verificar instalaciones:

```bash
node --version
npm --version
git --version
```

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/fron-todolist.git
cd fron-todolist
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar la API Backend

⚠️ **Importante**: Este frontend requiere un backend que proporcione una API REST.

La aplicación espera que el backend esté disponible en:
- **URL base**: `/api`
- **Puerto**: 3000 (configurado como proxy)

#### Estructura de la API esperada:

```
GET    /api/tasks          # Obtener todas las tareas
GET    /api/tasks/:id      # Obtener una tarea específica
POST   /api/tasks          # Crear nueva tarea
PUT    /api/tasks/:id      # Actualizar tarea
DELETE /api/tasks/:id      # Eliminar tarea
```

#### Formato de datos esperado:

```json
{
  "id": 1,
  "titulo": "Título de la tarea",
  "descripcion": "Descripción detallada",
  "estado": "pendiente", // "pendiente" | "completada"
  "fecha_limite": "2024-12-31 23:59:59",
  "prioridad": "media", // "baja" | "media" | "alta"
  "fecha_creacion": "2024-01-15 10:30:00"
}
```

### 4. Ejecutar la aplicación

```bash
npm start
```

La aplicación se abrirá automáticamente en [http://localhost:3000](http://localhost:3000)

## 📁 Estructura del Proyecto

```
fron-todolist/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── ...
├── src/
│   ├── components/
│   │   ├── Dashboard.js      # Panel principal
│   │   ├── TaskCreate.js     # Formulario de creación
│   │   ├── TaskEdit.js       # Formulario de edición
│   │   ├── TaskList.js       # Lista y tabla de tareas
│   │   └── TaskShow.js       # Vista de detalles
│   ├── services/
│   │   └── api.js           # Configuración del dataProvider
│   ├── styles/
│   │   └── custom.css       # Estilos personalizados
│   ├── App.js               # Componente principal
│   └── index.js             # Punto de entrada
├── package.json
└── README.md
```

## 🎯 Funcionalidades Principales

### 📝 Gestión de Tareas
- **Crear**: Formulario completo con validaciones
- **Editar**: Modificación de todos los campos
- **Eliminar**: Confirmación antes de eliminar
- **Ver detalles**: Vista completa de la información

### 🔍 Filtros y Búsqueda
- Búsqueda por título (siempre visible)
- Filtro por estado (Completada/Pendiente)
- Filtro por prioridad (Alta/Media/Baja)
- Filtro por fecha límite

### 📊 Características de la Interfaz
- Tabla responsive con paginación
- Chips de colores para prioridades y estados
- Iconos intuitivos para acciones
- Validaciones en tiempo real
- Mensajes de confirmación

## 🚀 Scripts Disponibles

```bash
# Iniciar servidor de desarrollo
npm start

# Crear build de producción
npm run build

# Ejecutar tests
npm test

# Eyectar configuración (no recomendado)
npm run eject
```

## 📤 Subir a GitHub

### 1. Crear repositorio en GitHub
1. Ve a [GitHub](https://github.com)
2. Haz clic en "New repository"
3. Nombra tu repositorio (ej: `fron-todolist`)
4. Agrega una descripción
5. Haz clic en "Create repository"

### 2. Conectar repositorio local

```bash
# Inicializar git (si no está inicializado)
git init

# Agregar archivos al staging
git add .

# Hacer commit inicial
git commit -m "Initial commit: Frontend TodoList con React Admin"

# Agregar origen remoto
git remote add origin https://github.com/tu-usuario/fron-todolist.git

# Subir al repositorio
git push -u origin main
```

### 3. Comandos Git útiles

```bash
# Ver estado de archivos
git status

# Agregar cambios específicos
git add archivo.js

# Hacer commit con mensaje
git commit -m "Descripción del cambio"

# Subir cambios
git push

# Ver historial
git log --oneline
```

## 🔧 Configuración Adicional

### Variables de Entorno

Puedes crear un archivo `.env` en la raíz del proyecto:

```env
# Puerto del servidor de desarrollo
PORT=3000

# URL de la API (si es diferente)
REACT_APP_API_URL=http://localhost:3001/api
```

### Proxy Configuration

El proyecto está configurado para usar proxy hacia `http://localhost:3000`. Si tu backend está en un puerto diferente, modifica el `package.json`:

```json
{
  "proxy": "http://localhost:3001"
}
```

## 🐛 Solución de Problemas

### Error: "Something is already running on port 3000"
```bash
# Encontrar proceso en el puerto
netstat -ano | findstr :3000

# Terminar proceso (Windows)
taskkill /PID <PID> /F

# O usar otro puerto
set PORT=3001 && npm start
```

### Error: "Module not found"
```bash
# Limpiar cache y reinstalar
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Error de CORS
Asegúrate de que tu backend tenga configurado CORS para permitir requests desde `http://localhost:3000`

## 📝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👥 Autor

**Tu Nombre** - [tu-email@ejemplo.com](mailto:tu-email@ejemplo.com)

Project Link: [https://github.com/tu-usuario/fron-todolist](https://github.com/tu-usuario/fron-todolist)

## 🙏 Agradecimientos

- [React Admin](https://marmelab.com/react-admin/) - Framework principal
- [Material-UI](https://mui.com/) - Componentes de interfaz
- [React](https://reactjs.org/) - Biblioteca base

---

⭐ **¡No olvides dar una estrella al proyecto si te fue útil!** ⭐

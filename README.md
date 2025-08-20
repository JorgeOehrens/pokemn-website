# Sitio Web de Pokémon
Uril de sitio web : [https://pokemon-website-pi.vercel.app/](https://pokemon-website-pi.vercel.app/)

Un sitio web moderno e interactivo de Pokémon construido con Next.js, mostrando datos de Pokémon desde [PokéAPI](https://pokeapi.co/).

![pokem wbsite gift](https://github.com/user-attachments/assets/3aee46c2-967c-4238-baba-9c762150f8bf)



## 🌟 Características

- Pokédex interactiva con información detallada de cada Pokémon
- Diseño de cuadrícula de Pokémon responsive
- Funcionalidad de filtrado y búsqueda de Pokémon
- Sistema de favoritos
- Estados de carga y manejo de errores
- Diseño adaptable a dispositivos móviles

## 🛠️ Tecnologías

### Frontend
- [Next.js](https://nextjs.org/) - Framework de React para producción
- TypeScript - Para código tipado seguro
- [Shadcn/ui](https://ui.shadcn.com/) - Para componentes de UI
- CSS Modules - Para estilos

### Integración de API
- [PokéAPI](https://pokeapi.co/) - API RESTful de Pokémon

### Pruebas
- Jest - Framework de pruebas
- React Testing Library - Pruebas de componentes

### Herramientas de Desarrollo
- ESLint - Análisis de código
- Prettier - Formateo de código
- PostCSS - Procesamiento de CSS

### Control de Versiones y Despliegue
- Git - Control de versiones
- GitHub - Alojamiento del repositorio
- Git Flow - Estrategia de ramas
  - `master` - Rama de producción
  - `develop` - Rama de desarrollo
  - `feature/*` - Ramas de características
  - `hotfix/*` - Ramas de correcciones
- [Vercel](https://vercel.com) - Plataforma de despliegue

## 🚀 Comenzando

1. Clonar el repositorio:
```bash
git clone https://github.com/JorgeOehrens/pokemon-website.git
```

2. Instalar dependencias:
```bash
pnpm install
```

3. Ejecutar el servidor de desarrollo:
```bash
pnpm dev
```

4. Abrir [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
├── app/                    # Directorio de la app Next.js
│   ├── pokedex/           # Páginas del Pokédex
│   └── pokegrid/          # Páginas de la cuadrícula de Pokémon
├── components/            # Componentes de React
│   ├── ui/               # Componentes de UI
│   └── ...               # Componentes de funcionalidades
├── hooks/                # Hooks personalizados de React
├── lib/                  # Funciones de utilidad
├── public/              # Archivos estáticos
├── styles/              # Estilos globales
└── __tests__/          # Archivos de prueba
```

## 🧪 Pruebas

Ejecutar pruebas con:
```bash
pnpm test
```

## 🔑 Características Principales

- **Pokédex**: Información detallada sobre cada Pokémon
- **Cuadrícula de Pokémon**: Navega por todos los Pokémon con filtros
- **Funcionalidad de Búsqueda**: Encuentra Pokémon por nombre
- **Diseño Responsive**: Funciona en todos los tamaños de dispositivos
- **Soporte de Temas**: Modo claro/oscuro
- **Manejo de Errores**: Límites de error elegantes
- **Estados de Carga**: Experiencias de carga suaves

## 💻 Desarrollo

Este proyecto sigue el flujo de trabajo de Git Flow:
1. Crear una rama de característica desde `develop`
2. Realizar cambios y commit
3. Abrir un PR para fusionar con `develop`
4. Después de las pruebas, fusionar con `master` para producción

## 🚀 Despliegue

El proyecto está desplegado en Vercel con despliegues automáticos:
- Los despliegues de producción se activan desde la rama `master`
- Se crean despliegues de vista previa para cada PR

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

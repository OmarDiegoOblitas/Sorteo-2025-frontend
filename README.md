# Sorteos QR - Plataforma de Sorteos Digitales

Aplicación web moderna para la generación de boletos de sorteo con códigos QR, desarrollada con Nuxt 3 y Vuetify.

## 🎯 Características

- **Diseño Responsive**: Optimizado para dispositivos móviles y desktop
- **Generación de Códigos QR**: Boletos digitales únicos y verificables
- **Interfaz Moderna**: Componentes de Vuetify con diseño limpio
- **SEO Optimizado**: Meta tags y estructura semántica
- **Navegación Intuitiva**: Experiencia de usuario fluida

## 📁 Estructura del Proyecto

```
sorteo/
├── pages/                      # Vistas de la aplicación
│   ├── index.vue              # Vista de inicio/home
│   ├── registro.vue           # Vista de registro de usuarios
│   └── sorteos/
│       ├── index.vue          # Listado de sorteos
│       └── [id].vue           # Detalle de sorteo individual
├── layouts/
│   └── default.vue            # Layout principal con navegación
├── plugins/
│   └── vuetify.ts             # Configuración de Vuetify
├── composables/
│   └── useSorteos.ts          # Composable para manejo de sorteos
├── types/
│   └── index.ts               # Definiciones de tipos TypeScript
├── utils/
│   └── helpers.ts             # Funciones de utilidad
├── nuxt.config.ts             # Configuración de Nuxt
└── package.json               # Dependencias del proyecto
```

## 🚀 Instalación

1. **Instalar dependencias**:
```bash
npm install
```

2. **Ejecutar en modo desarrollo**:
```bash
npm run dev
```

3. **Compilar para producción**:
```bash
npm run build
```

4. **Previsualizar build de producción**:
```bash
npm run preview
```

## 📄 Vistas de la Aplicación

### 1. Vista de Inicio (`/`)
- Hero section con llamados a la acción
- Sección "¿Cómo funciona?" con 3 pasos
- Beneficios del servicio
- Estadísticas de la plataforma
- Call-to-action principal

**Características**:
- Diseño atractivo con gradientes
- Imágenes de alta calidad
- Botones destacados para registro y ver sorteos
- Totalmente responsive

### 2. Vista de Registro (`/registro`)
- Formulario de registro con validaciones
- Campos: nombre, email, confirmación de email, teléfono
- Validaciones en tiempo real con Vuetify
- Aceptación de términos y condiciones
- Mensaje de éxito con redirección

**Validaciones incluidas**:
- Email válido y confirmación coincidente
- Nombre mínimo 3 caracteres
- Teléfono opcional con validación de formato
- Aceptación obligatoria de términos

### 3. Vista de Sorteos (`/sorteos`)
- Grid de tarjetas con sorteos activos
- Filtros por búsqueda, categoría y orden
- Barra de estadísticas
- Información detallada de cada sorteo
- Progress bar de participación
- Diseño adaptable (1-4 columnas según pantalla)

**Funcionalidades**:
- Búsqueda en tiempo real
- Filtrado por categoría
- Ordenamiento múltiple
- Estado visual del sorteo

### 4. Vista de Detalle de Sorteo (`/sorteos/[id]`)
- Información completa del producto
- Generación de boleto con código QR
- Visualización del boleto digital
- Descarga y compartir boleto
- Sorteos relacionados

**Proceso de participación**:
1. Ver detalles del sorteo
2. Aceptar reglas
3. Generar boleto
4. Visualizar código QR único
5. Descargar/compartir boleto

## 🎨 Tecnologías

- **Nuxt 3**: Framework Vue.js de última generación
- **Vuetify 3**: Componentes Material Design
- **TypeScript**: Tipado estático
- **QRCode**: Generación de códigos QR
- **Material Design Icons**: Iconografía

## 🎨 Paleta de Colores

```typescript
primary: '#6366F1'    // Índigo
secondary: '#EC4899'  // Rosa
accent: '#8B5CF6'     // Púrpura
success: '#10B981'    // Verde
warning: '#F59E0B'    // Ámbar
error: '#EF4444'      // Rojo
info: '#3B82F6'       // Azul
```

## 📱 Responsive Design

La aplicación está optimizada para:
- **Mobile**: < 600px (cols="12")
- **Tablet**: 600px - 960px (cols="6")
- **Desktop**: 960px - 1280px (cols="4")
- **Large Desktop**: > 1280px (cols="3")

## 🧩 Componentes Principales

### Layout
- App Bar con navegación
- Drawer mobile
- Footer con enlaces

### Componentes Vuetify Usados
- `v-container`, `v-row`, `v-col`
- `v-card`, `v-card-text`, `v-card-actions`
- `v-btn`, `v-icon`, `v-chip`
- `v-form`, `v-text-field`, `v-checkbox`
- `v-img`, `v-avatar`, `v-divider`
- `v-progress-linear`, `v-progress-circular`
- `v-alert`, `v-list`, `v-select`

## 🔧 Utilidades y Helpers

### Composables
- `useSorteos()`: Gestión de datos de sorteos

### Helpers
- `formatDate()`: Formateo de fechas
- `formatCurrency()`: Formateo de moneda
- `generateTicketNumber()`: Generación de números de boleto
- `generateUniqueId()`: IDs únicos
- `isValidEmail()`: Validación de email
- `isValidPhone()`: Validación de teléfono

## 📝 Tipos TypeScript

```typescript
interface Sorteo {
  id: number
  title: string
  description: string
  image: string
  category: string
  value: number
  participants: number
  ticketsAvailable: number
  daysLeft: number
  progress: number
  status: 'active' | 'finished' | 'upcoming'
  drawDate: string
  features?: string[]
}

interface Ticket {
  number: string
  id: string
  date: string
  qrData: string
  sorteoId: number
  sorteoTitle: string
}
```

## 🚧 Notas de Desarrollo

- No incluye backend real (datos mock)
- Sin autenticación implementada
- Los sorteos son datos de ejemplo
- QR codes se generan en el cliente
- Las imágenes provienen de Unsplash

## 🎯 Próximos Pasos (Recomendados)

1. Integrar API backend
2. Implementar autenticación real
3. Base de datos para sorteos y usuarios
4. Sistema de pagos
5. Panel de administración
6. Envío de emails
7. Notificaciones push
8. Verificación de boletos

## 📄 Licencia

Este es un proyecto de demostración.

## 👨‍💻 Desarrollo

Desarrollado con ❤️ usando Nuxt 3 y Vuetify

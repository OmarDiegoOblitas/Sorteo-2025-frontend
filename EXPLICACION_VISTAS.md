# Explicación de las Vistas - Sorteos QR

## 📱 Estructura General

El proyecto sigue la arquitectura de Nuxt 3 con:
- **Páginas**: Cada vista es un archivo `.vue` en la carpeta `/pages`
- **Layout**: Un layout compartido en `/layouts/default.vue`
- **Componentes**: Uso extensivo de componentes Vuetify
- **Responsive**: Mobile-first design con breakpoints de Vuetify

---

## 1️⃣ Vista de Inicio (`pages/index.vue`)

### Propósito
Página de bienvenida que presenta la plataforma y convierte visitantes en usuarios registrados.

### Secciones

#### Hero Section
- Título principal con texto destacado en color primario
- Descripción del servicio
- 2 botones CTA: "Registrarme Ahora" y "Ver Sorteos"
- Imagen atractiva del lado derecho (desktop) o debajo (mobile)

#### Sección "¿Cómo Funciona?"
- 3 tarjetas con los pasos del proceso:
  1. **Regístrate**: Con email
  2. **Elige un Sorteo**: Explora premios
  3. **Obtén tu Boleto QR**: Código único
- Cada tarjeta tiene:
  - Avatar con icono y color distintivo
  - Número de paso
  - Título y descripción

#### Sección de Beneficios
- Lista de 4 ventajas principales
- Iconos coloridos con descripciones
- Imagen ilustrativa

#### Call-to-Action (CTA)
- Tarjeta destacada con fondo gradiente primario
- Invitación a registrarse
- Botón blanco contrastante

#### Estadísticas
- 4 métricas clave en formato grande:
  - Usuarios totales
  - Sorteos realizados
  - Ganadores
  - Satisfacción

### Características Técnicas
```vue
<script setup lang="ts">
// Define meta tags para SEO
definePageMeta({ layout: 'default' })

// Arrays de datos
const steps = [...] // Pasos del proceso
const benefits = [...] // Beneficios
const stats = [...] // Estadísticas

// SEO con useHead
useHead({
  title: 'Inicio - Sorteos QR',
  meta: [...]
})
</script>
```

### Responsive
- Hero: 2 columnas en desktop (6-6), 1 en mobile (12)
- Steps: 3 columnas en desktop (4), 2 en tablet (6), 1 en mobile (12)
- Stats: 4 columnas en desktop (3), 2 en mobile (6)

---

## 2️⃣ Vista de Registro (`pages/registro.vue`)

### Propósito
Capturar información de nuevos usuarios con validación completa.

### Componentes Principales

#### Formulario
Campos incluidos:
1. **Nombre completo**
   - Requerido, mínimo 3 caracteres
   - Icono: `mdi-account`

2. **Correo electrónico**
   - Requerido, formato email válido
   - Icono: `mdi-email`

3. **Confirmación de correo**
   - Debe coincidir con el email
   - Icono: `mdi-email-check`

4. **Teléfono (opcional)**
   - Validación de formato
   - Icono: `mdi-phone`

5. **Checkboxes**
   - Términos y condiciones (requerido)
   - Newsletter (opcional, activado por defecto)

#### Validaciones
```typescript
const nameRules = [
  (v: string) => !!v || 'El nombre es requerido',
  (v: string) => (v && v.length >= 3) || 'Mínimo 3 caracteres',
]

const emailConfirmRules = [
  (v: string) => !!v || 'Debes confirmar tu correo',
  (v: string) => v === formData.email || 'Los correos no coinciden',
]
```

#### Flujo de Registro
1. Usuario completa formulario
2. Validación en tiempo real
3. Click en "Crear Cuenta"
4. Loading state (simulación de API call)
5. Alert de éxito con email enviado
6. Redirección automática a `/sorteos` después de 2s

#### Tarjetas de Beneficios
Debajo del formulario, 3 pequeñas tarjetas muestran:
- Boleto gratis
- Notificaciones
- Soporte 24/7

### Características Técnicas
```vue
<script setup lang="ts">
const formRef = ref() // Referencia al formulario
const formValid = ref(false) // Estado de validación
const loading = ref(false) // Estado de carga
const showSuccess = ref(false) // Mostrar alerta de éxito

const formData = reactive({
  name: '',
  email: '',
  emailConfirm: '',
  phone: '',
  acceptTerms: false,
  newsletter: true
})

// Función de envío
const handleSubmit = async () => {
  const { valid } = await formRef.value.validate()
  if (!valid) return
  
  loading.value = true
  // Simular API call...
}
</script>
```

### Responsive
- Card centrada con max-width
- Beneficios: 3 columnas en tablet+ (4), 1 en mobile (12)
- Padding adaptable (pa-4 en mobile, pa-md-8 en desktop)

---

## 3️⃣ Vista de Sorteos (`pages/sorteos/index.vue`)

### Propósito
Mostrar todos los sorteos activos con filtros y búsqueda.

### Secciones

#### Header
- Título grande centrado
- Descripción breve

#### Barra de Filtros
3 controles:
1. **Búsqueda** (`v-text-field`)
   - Filtro en tiempo real por título/descripción
   - Icono de lupa

2. **Categoría** (`v-select`)
   - Todas, Tecnología, Hogar, Deportes, Moda, Viajes
   - Icono de filtro

3. **Ordenar por** (`v-select`)
   - Más recientes
   - Mayor valor
   - Menos participantes
   - Por terminar

#### Barra de Estadísticas
Card con 4 métricas:
- Sorteos activos (filtrados)
- Total de participantes
- Sorteos por terminar (≤7 días)
- Total en premios

#### Grid de Sorteos
Cada card incluye:
- **Imagen**: Con chip de días restantes
- **Categoría**: Chip colorido
- **Título y descripción**
- **Estadísticas**:
  - Participantes (icono de grupo)
  - Boletos disponibles (icono de ticket)
- **Valor del premio**: En grande
- **Progress circular**: % de boletos vendidos
- **Botón**: "Participar" → link a detalle

#### Estado Vacío
Si no hay resultados:
- Icono grande de búsqueda
- Mensaje
- Botón para limpiar filtros

#### Load More
Botón para cargar más sorteos (simulado)

### Características Técnicas
```vue
<script setup lang="ts">
// Estado de filtros
const searchQuery = ref('')
const selectedCategory = ref('Todas')
const sortBy = ref('Más recientes')

// Datos mock
const sorteos = ref([...]) // 8 sorteos de ejemplo

// Computed para filtrado
const filteredSorteos = computed(() => {
  let result = [...sorteos.value]
  
  // Filtrar por búsqueda
  if (searchQuery.value) {
    result = result.filter(s => 
      s.title.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }
  
  // Filtrar por categoría
  if (selectedCategory.value !== 'Todas') {
    result = result.filter(s => s.category === selectedCategory.value)
  }
  
  // Ordenar
  if (sortBy.value === 'Mayor valor') {
    result.sort((a, b) => b.value - a.value)
  }
  
  return result
})

// Función para colores de categoría
const getCategoryColor = (category: string) => {
  const colors = {
    'Tecnología': 'primary',
    'Hogar': 'success',
    'Deportes': 'warning',
    // ...
  }
  return colors[category] || 'grey'
}
</script>
```

### Responsive
- Filtros: 1 fila en desktop (4-4-4), 3 filas en mobile (12-6-6)
- Stats: 4 columnas en tablet+ (3), 2 en mobile (6)
- Cards: 4 columnas desktop (3), 2 tablet (6), 1 mobile (12)

---

## 4️⃣ Vista de Detalle (`pages/sorteos/[id].vue`)

### Propósito
Mostrar información completa del sorteo y generar boleto con QR.

### Secciones

#### Información del Producto (Col 1)

**Card Principal**
- Imagen grande (400px height)
- Chip de días restantes
- Chip de categoría
- Título (h1)
- Descripción completa
- Lista de características con checks verdes

#### Panel de Participación (Col 2)

**Card de Valor**
- Fondo tonal primario
- Precio destacado en grande
- Chip "Valor de mercado"

**Card de Progreso**
- Barra de progreso con %
- 2 estadísticas:
  - Participantes (icono de grupo)
  - Boletos disponibles
- Fecha del sorteo con icono de calendario

**Card de Participación** (Estado 1: Antes de generar)
- Alert informativo con pasos
- Checkbox de aceptar reglas (requerido)
- Botón "Generar Mi Boleto" (disabled si no acepta)
- Chip de "Proceso seguro"

**Card de Boleto** (Estado 2: Después de generar)
- Fondo gradiente
- Icono de check success
- Información del boleto:
  - Número de boleto
  - Fecha de emisión
  - ID único
- **Código QR generado**:
  - Canvas con QR
  - Datos codificados en JSON
  - Estilo personalizado (colores)
- Botones de acción:
  - Descargar boleto
  - Compartir (Web Share API o clipboard)
- Alert de advertencia para guardar

#### Sorteos Relacionados
3 cards con otros sorteos de la misma categoría

### Generación de QR

```vue
<script setup lang="ts">
import QRCode from 'qrcode'

const generateTicket = async () => {
  loading.value = true
  
  // Generar datos del boleto
  const ticketNumber = `ST-${sorteoId}-${random}`
  const ticketId = `${Date.now()}-${randomString}`
  
  ticket.number = ticketNumber
  ticket.id = ticketId
  ticket.date = currentDate
  ticket.qrData = JSON.stringify({
    sorteoId,
    ticketNumber,
    ticketId,
    date: currentDate,
    sorteo: sorteo.value.title
  })
  
  ticketGenerated.value = true
  loading.value = false
  
  // Generar QR en canvas
  nextTick(() => {
    QRCode.toCanvas(ticket.qrData, {
      width: 250,
      margin: 2,
      color: {
        dark: '#6366F1',  // Color primario
        light: '#FFFFFF'
      }
    }, (error, canvas) => {
      qrCodeElement.value?.appendChild(canvas)
    })
  })
}
</script>
```

### Funciones de Acción

**Descargar Boleto**
```typescript
const downloadTicket = () => {
  const ticketData = `
    Sorteo: ${sorteo.value.title}
    Número: ${ticket.number}
    ID: ${ticket.id}
    Fecha: ${ticket.date}
  `.trim()
  
  const blob = new Blob([ticketData], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `boleto-${ticket.number}.txt`
  link.click()
}
```

**Compartir Boleto**
```typescript
const shareTicket = () => {
  if (navigator.share) {
    navigator.share({
      title: 'Mi Boleto de Sorteo',
      text: `¡Participo en el sorteo de ${sorteo.value.title}!`,
      url: window.location.href
    })
  } else {
    // Fallback: copiar al portapapeles
    navigator.clipboard.writeText(...)
  }
}
```

### Routing Dinámico
```vue
<script setup lang="ts">
const route = useRoute()
const sorteoId = Number(route.params.id)

// Obtener sorteo por ID
const sorteo = computed(() => {
  const sorteos = [...]
  return sorteos.find(s => s.id === sorteoId) || sorteos[0]
})
</script>
```

### Estilos Personalizados
```css
.ticket-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.qr-container {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.ticket-info {
  background: rgba(99, 102, 241, 0.05);
  padding: 16px;
  border-radius: 8px;
}
```

### Responsive
- Layout: 2 columnas desktop (6-6), 1 mobile (12)
- Imagen: altura 400px
- QR: ancho 250px
- Related: 3 cards en desktop (4), 2 tablet (6), 1 mobile (12)

---

## 🎨 Layout Principal (`layouts/default.vue`)

### Componentes

#### App Bar
- Color primario
- Logo con icono de ticket
- Nombre "Sorteos QR"
- Navegación desktop (botones)
- Menú hamburguesa mobile

#### Navigation Drawer
- Solo mobile
- Temporal (se cierra al seleccionar)
- Posición derecha
- Lista con iconos

#### Main Content
- Slot para páginas
- Espaciado automático

#### Footer
- Fondo oscuro
- 3 columnas en desktop:
  1. Info de la empresa
  2. Enlaces principales
  3. Redes sociales
- 1 columna en mobile
- Copyright en la parte inferior

### Items de Navegación
```typescript
const navItems = [
  { title: 'Inicio', to: '/', icon: 'mdi-home' },
  { title: 'Sorteos', to: '/sorteos', icon: 'mdi-gift' },
  { title: 'Registro', to: '/registro', icon: 'mdi-account-plus' },
]
```

---

## 🔧 Archivos de Configuración

### `nuxt.config.ts`
```typescript
export default defineNuxtConfig({
  css: [
    'vuetify/styles',
    '@mdi/font/css/materialdesignicons.css',
  ],
  build: {
    transpile: ['vuetify'],
  },
  app: {
    head: {
      title: 'Sorteos QR - Participa y Gana',
      meta: [...]
    }
  }
})
```

### `plugins/vuetify.ts`
```typescript
import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    theme: {
      themes: {
        light: {
          colors: {
            primary: '#6366F1',
            secondary: '#EC4899',
            // ...
          }
        }
      }
    }
  })
  
  nuxtApp.vueApp.use(vuetify)
})
```

---

## 📊 Flujo de Usuario

1. **Landing** (`/`)
   - Usuario ve presentación
   - Click en "Registrarme"

2. **Registro** (`/registro`)
   - Completa formulario
   - Validación exitosa
   - Redirección a sorteos

3. **Listado** (`/sorteos`)
   - Ve todos los sorteos
   - Filtra por categoría
   - Busca producto específico
   - Click en "Participar"

4. **Detalle** (`/sorteos/[id]`)
   - Ve información completa
   - Acepta reglas
   - Genera boleto
   - Ve código QR
   - Descarga/comparte boleto

---

## 🎯 Mejores Prácticas Implementadas

### Vue 3 Composition API
- `<script setup>` en todas las vistas
- `ref()` y `reactive()` para estado
- `computed()` para valores derivados
- `definePageMeta()` para configuración de página
- `useHead()` para SEO

### TypeScript
- Tipos definidos en `/types`
- Interfaces para Sorteo, Ticket, User
- Type safety en funciones

### Responsive Design
- Breakpoints de Vuetify
- Grid system (v-row, v-col)
- Clases responsive (d-none d-md-flex)
- Padding/margin adaptables (pa-4 pa-md-8)

### UX/UI
- Loading states en acciones
- Validaciones visuales
- Feedback inmediato
- Estados vacíos
- Confirmaciones de éxito
- Acciones destructivas con confirmación

### Performance
- Imágenes optimizadas (Unsplash)
- Lazy loading de imágenes (v-img)
- Computed properties para filtros
- nextTick() para renderizado de canvas

### Accesibilidad
- Labels descriptivos
- Iconos con significado
- Colores con buen contraste
- Feedback visual y textual
- Navegación por teclado (componentes Vuetify)

---

## 🚀 Comandos de Desarrollo

```bash
# Instalar
npm install

# Desarrollo
npm run dev
# → http://localhost:3000

# Build
npm run build

# Preview
npm run preview
```

---

## 📦 Dependencias Principales

```json
{
  "nuxt": "^3.13.0",
  "vue": "^3.4.0",
  "vuetify": "^3.5.0",
  "qrcode": "^1.5.3",
  "@mdi/font": "^7.4.47"
}
```

---

Esta documentación cubre todos los aspectos técnicos y funcionales de cada vista de la aplicación. 🎉

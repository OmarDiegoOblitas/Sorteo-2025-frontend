<template>
  <v-container>
    <!-- Header Section -->
    <v-row class="mt-4 mt-md-8">
      <v-col cols="12" class="text-center">
        <h1 class="text-h3 text-md-h2 font-weight-bold mb-3">
          Sorteos Activos
        </h1>
        <p class="text-h6 text-grey-darken-1 mb-6">
          Elige tu premio favorito y participa ahora
        </p>
      </v-col>
    </v-row>

    <!-- Filters Section -->
    <v-row class="mb-6">
      <v-col cols="12" md="4">
        <v-text-field
          v-model="searchQuery"
          label="Buscar sorteo"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          color="primary"
          clearable
          hide-details
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6" md="4">
        <v-select
          v-model="selectedCategory"
          :items="categories"
          label="Categoría"
          prepend-inner-icon="mdi-filter"
          variant="outlined"
          color="primary"
          hide-details
        ></v-select>
      </v-col>
      <v-col cols="12" sm="6" md="4">
        <v-select
          v-model="sortBy"
          :items="sortOptions"
          label="Ordenar por"
          prepend-inner-icon="mdi-sort"
          variant="outlined"
          color="primary"
          hide-details
        ></v-select>
      </v-col>
    </v-row>

    <!-- Stats Bar -->
    <v-row class="mb-8">
      <v-col cols="12">
        <v-card class="pa-4" color="primary" variant="tonal" rounded="lg">
          <v-row class="text-center">
            <v-col cols="6" sm="3">
              <div class="text-h5 font-weight-bold">{{ filteredSorteos.length }}</div>
              <div class="text-caption">Sorteos Activos</div>
            </v-col>
            <v-col cols="6" sm="3">
              <div class="text-h5 font-weight-bold">{{ totalParticipants }}</div>
              <div class="text-caption">Participantes</div>
            </v-col>
            <v-col cols="6" sm="3">
              <div class="text-h5 font-weight-bold">{{ sorteosPorTerminar }}</div>
              <div class="text-caption">Por Terminar</div>
            </v-col>
            <v-col cols="6" sm="3">
              <div class="text-h5 font-weight-bold">$ {{ totalPremios }}K</div>
              <div class="text-caption">En Premios</div>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <!-- Sorteos Grid -->
    <v-row v-if="filteredSorteos.length > 0">
      <v-col
        v-for="sorteo in filteredSorteos"
        :key="sorteo.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card 
          class="h-100 d-flex flex-column"
          elevation="4"
          rounded="lg"
          hover
        >
          <!-- Image -->
          <v-img
            :src="sorteo.image"
            height="220"
            cover
            class="align-end"
            gradient="to bottom, rgba(0,0,0,.1), rgba(0,0,0,.5)"
          >
            <v-chip
              :color="sorteo.status === 'active' ? 'success' : 'warning'"
              size="small"
              class="ma-2"
            >
              <v-icon start size="small">mdi-clock-outline</v-icon>
              {{ sorteo.daysLeft }} días
            </v-chip>
          </v-img>

          <!-- Content -->
          <v-card-text class="flex-grow-1">
            <v-chip
              :color="getCategoryColor(sorteo.category)"
              size="small"
              class="mb-2"
            >
              {{ sorteo.category }}
            </v-chip>
            
            <h3 class="text-h6 font-weight-bold mb-2">
              {{ sorteo.title }}
            </h3>
            
            <p class="text-body-2 text-grey-darken-1 mb-3">
              {{ sorteo.description }}
            </p>

            <v-divider class="my-3"></v-divider>

            <!-- Stats -->
            <div class="d-flex justify-space-between align-center mb-2">
              <div class="d-flex align-center">
                <v-icon size="small" class="mr-1">mdi-account-group</v-icon>
                <span class="text-caption">{{ sorteo.participants }}</span>
              </div>
              <div class="d-flex align-center">
                <v-icon size="small" class="mr-1">mdi-ticket</v-icon>
                <span class="text-caption">{{ sorteo.ticketsAvailable }} disponibles</span>
              </div>
            </div>

            <!-- Price -->
            <div class="d-flex align-center justify-space-between mb-3">
              <div>
                <div class="text-caption text-grey-darken-1">Valor del premio</div>
                <div class="text-h6 font-weight-bold text-primary">
                  ${{ sorteo.value.toLocaleString() }}
                </div>
              </div>
              <v-progress-circular
                :model-value="sorteo.progress"
                :size="50"
                :width="5"
                color="primary"
              >
                <span class="text-caption">{{ sorteo.progress }}%</span>
              </v-progress-circular>
            </div>
          </v-card-text>

          <!-- Actions -->
          <v-card-actions class="px-4 pb-4">
            <v-btn
              :to="`/sorteos/${sorteo.id}`"
              color="primary"
              block
              size="large"
              rounded="lg"
            >
              <v-icon start>mdi-ticket-confirmation</v-icon>
              Participar
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Empty State -->
    <v-row v-else>
      <v-col cols="12" class="text-center py-16">
        <v-icon size="120" color="grey-lighten-1">mdi-magnify</v-icon>
        <h3 class="text-h5 mt-4 mb-2">No se encontraron sorteos</h3>
        <p class="text-body-1 text-grey-darken-1">
          Intenta cambiar los filtros de búsqueda
        </p>
        <v-btn
          color="primary"
          class="mt-4"
          @click="clearFilters"
        >
          Limpiar filtros
        </v-btn>
      </v-col>
    </v-row>

    <!-- Load More Button -->
    <v-row v-if="canLoadMore && filteredSorteos.length > 0" class="mt-6">
      <v-col cols="12" class="text-center">
        <v-btn
          color="primary"
          variant="outlined"
          size="large"
          rounded="lg"
          @click="loadMore"
        >
          <v-icon start>mdi-refresh</v-icon>
          Cargar más sorteos
        </v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default'
})

// State
const searchQuery = ref('')
const selectedCategory = ref('Todas')
const sortBy = ref('Más recientes')
const canLoadMore = ref(true)

// Options
const categories = ['Todas', 'Tecnología', 'Hogar', 'Deportes', 'Moda', 'Viajes']
const sortOptions = ['Más recientes', 'Mayor valor', 'Menos participantes', 'Por terminar']

// Mock Data
const sorteos = ref([
  {
    id: 1,
    title: 'iPhone 15 Pro Max',
    description: 'El último modelo de Apple con 256GB de almacenamiento y pantalla Super Retina',
    image: 'https://images.unsplash.com/photo-1696446702738-deb8c5f6edee?w=400&h=300&fit=crop',
    category: 'Tecnología',
    value: 1299,
    participants: 234,
    ticketsAvailable: 766,
    daysLeft: 7,
    progress: 65,
    status: 'active'
  },
  {
    id: 2,
    title: 'PlayStation 5',
    description: 'Consola de videojuegos con 2 controles y juego incluido',
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&h=300&fit=crop',
    category: 'Tecnología',
    value: 599,
    participants: 456,
    ticketsAvailable: 544,
    daysLeft: 3,
    progress: 83,
    status: 'active'
  },
  {
    id: 3,
    title: 'Apple Watch Series 9',
    description: 'Reloj inteligente con GPS y monitoreo de salud avanzado',
    image: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&h=300&fit=crop',
    category: 'Tecnología',
    value: 429,
    participants: 189,
    ticketsAvailable: 811,
    daysLeft: 12,
    progress: 45,
    status: 'active'
  },
  {
    id: 4,
    title: 'MacBook Air M2',
    description: 'Laptop ultraligera con chip M2, 16GB RAM y 512GB SSD',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop',
    category: 'Tecnología',
    value: 1499,
    participants: 178,
    ticketsAvailable: 822,
    daysLeft: 15,
    progress: 38,
    status: 'active'
  },
  {
    id: 5,
    title: 'Samsung Smart TV 65"',
    description: 'Televisor 4K QLED con tecnología Neo QLED y sonido envolvente',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop',
    category: 'Hogar',
    value: 1299,
    participants: 312,
    ticketsAvailable: 688,
    daysLeft: 5,
    progress: 72,
    status: 'active'
  },
  {
    id: 6,
    title: 'Bicicleta de Montaña',
    description: 'Bicicleta profesional con suspensión completa y 27 velocidades',
    image: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=400&h=300&fit=crop',
    category: 'Deportes',
    value: 899,
    participants: 145,
    ticketsAvailable: 855,
    daysLeft: 20,
    progress: 28,
    status: 'active'
  },
  {
    id: 7,
    title: 'AirPods Pro 2',
    description: 'Auriculares inalámbricos con cancelación de ruido activa',
    image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400&h=300&fit=crop',
    category: 'Tecnología',
    value: 249,
    participants: 521,
    ticketsAvailable: 479,
    daysLeft: 2,
    progress: 91,
    status: 'active'
  },
  {
    id: 8,
    title: 'Cafetera Espresso Deluxe',
    description: 'Máquina de café profesional con molinillo integrado',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=300&fit=crop',
    category: 'Hogar',
    value: 399,
    participants: 267,
    ticketsAvailable: 733,
    daysLeft: 8,
    progress: 56,
    status: 'active'
  }
])

// Computed
const filteredSorteos = computed(() => {
  let result = [...sorteos.value]

  // Filter by search
  if (searchQuery.value) {
    result = result.filter(s => 
      s.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }

  // Filter by category
  if (selectedCategory.value && selectedCategory.value !== 'Todas') {
    result = result.filter(s => s.category === selectedCategory.value)
  }

  // Sort
  if (sortBy.value === 'Mayor valor') {
    result.sort((a, b) => b.value - a.value)
  } else if (sortBy.value === 'Menos participantes') {
    result.sort((a, b) => a.participants - b.participants)
  } else if (sortBy.value === 'Por terminar') {
    result.sort((a, b) => a.daysLeft - b.daysLeft)
  }

  return result
})

const totalParticipants = computed(() => 
  sorteos.value.reduce((sum, s) => sum + s.participants, 0)
)

const sorteosPorTerminar = computed(() => 
  sorteos.value.filter(s => s.daysLeft <= 7).length
)

const totalPremios = computed(() => 
  Math.round(sorteos.value.reduce((sum, s) => sum + s.value, 0) / 1000)
)

// Methods
const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    'Tecnología': 'primary',
    'Hogar': 'success',
    'Deportes': 'warning',
    'Moda': 'secondary',
    'Viajes': 'info'
  }
  return colors[category] || 'grey'
}

const clearFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = 'Todas'
  sortBy.value = 'Más recientes'
}

const loadMore = () => {
  // Simulate loading more
  canLoadMore.value = false
}

useHead({
  title: 'Sorteos Activos - Sorteos QR',
  meta: [
    { name: 'description', content: 'Explora todos los sorteos activos y participa por increíbles premios' }
  ]
})
</script>

<template>
  <v-container>
    <v-row class="mt-4">
      <!-- Back Button -->
      <v-col cols="12">
        <v-btn
          to="/sorteos"
          variant="text"
          color="primary"
        >
          <v-icon start>mdi-arrow-left</v-icon>
          Volver a sorteos
        </v-btn>
      </v-col>
    </v-row>

    <v-row v-if="sorteo">
      <!-- Product Images & Info -->
      <v-col cols="12" md="6">
        <v-card elevation="4" rounded="lg">
          <v-img
            :src="sorteo.image"
            height="400"
            cover
          >
            <v-chip
              :color="sorteo.status === 'active' ? 'success' : 'warning'"
              class="ma-4"
            >
              <v-icon start>mdi-clock-outline</v-icon>
              {{ sorteo.daysLeft }} días restantes
            </v-chip>
          </v-img>

          <v-card-text class="pa-6">
            <v-chip
              :color="getCategoryColor(sorteo.category)"
              size="small"
              class="mb-3"
            >
              {{ sorteo.category }}
            </v-chip>

            <h1 class="text-h4 font-weight-bold mb-3">
              {{ sorteo.title }}
            </h1>

            <p class="text-body-1 text-grey-darken-1 mb-4">
              {{ sorteo.fullDescription }}
            </p>

            <v-divider class="my-4"></v-divider>

            <!-- Features -->
            <h3 class="text-h6 font-weight-bold mb-3">Características</h3>
            <v-list bg-color="transparent" class="pa-0">
              <v-list-item
                v-for="(feature, index) in sorteo.features"
                :key="index"
                class="px-0"
              >
                <template v-slot:prepend>
                  <v-icon color="success" size="small">mdi-check-circle</v-icon>
                </template>
                <v-list-item-title>{{ feature }}</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Participation Section -->
      <v-col cols="12" md="6">
        <!-- Prize Value Card -->
        <v-card class="mb-4" color="primary" variant="tonal" elevation="2" rounded="lg">
          <v-card-text class="text-center pa-6">
            <div class="text-caption text-grey-darken-1 mb-1">Valor del premio</div>
            <div class="text-h3 font-weight-bold text-primary mb-2">
              ${{ sorteo.value.toLocaleString() }}
            </div>
            <v-chip color="success" size="small">
              <v-icon start size="small">mdi-trending-up</v-icon>
              Valor de mercado
            </v-chip>
          </v-card-text>
        </v-card>

        <!-- Progress Card -->
        <v-card class="mb-4" elevation="4" rounded="lg">
          <v-card-text class="pa-6">
            <h3 class="text-h6 font-weight-bold mb-4">Progreso del Sorteo</h3>
            
            <v-progress-linear
              :model-value="sorteo.progress"
              color="primary"
              height="12"
              rounded
              class="mb-3"
            >
              <template v-slot:default="{ value }">
                <strong class="text-white">{{ Math.ceil(value) }}%</strong>
              </template>
            </v-progress-linear>

            <v-row class="text-center mt-4">
              <v-col cols="6">
                <v-icon color="primary" class="mb-2">mdi-account-group</v-icon>
                <div class="text-h6 font-weight-bold">{{ sorteo.participants }}</div>
                <div class="text-caption text-grey-darken-1">Participantes</div>
              </v-col>
              <v-col cols="6">
                <v-icon color="success" class="mb-2">mdi-ticket-outline</v-icon>
                <div class="text-h6 font-weight-bold">{{ sorteo.ticketsAvailable }}</div>
                <div class="text-caption text-grey-darken-1">Boletos disponibles</div>
              </v-col>
            </v-row>

            <v-divider class="my-4"></v-divider>

            <div class="d-flex align-center justify-space-between">
              <div>
                <div class="text-caption text-grey-darken-1">Fecha del sorteo</div>
                <div class="text-body-1 font-weight-medium">{{ sorteo.drawDate }}</div>
              </div>
              <v-icon color="primary">mdi-calendar-clock</v-icon>
            </div>
          </v-card-text>
        </v-card>

        <!-- Participation Card -->
        <v-card v-if="!ticketGenerated" elevation="4" rounded="lg">
          <v-card-text class="pa-6">
            <h3 class="text-h6 font-weight-bold mb-4">Participa Ahora</h3>

            <v-alert
              type="info"
              variant="tonal"
              class="mb-4"
            >
              <v-alert-title class="text-body-1 font-weight-bold">
                ¿Cómo participar?
              </v-alert-title>
              <div class="text-body-2 mt-2">
                1. Haz clic en "Generar Boleto"<br>
                2. Recibirás tu código QR único<br>
                3. Guarda tu boleto digital<br>
                4. Espera el día del sorteo
              </div>
            </v-alert>

            <v-checkbox
              v-model="acceptRules"
              color="primary"
            >
              <template v-slot:label>
                <div class="text-body-2">
                  He leído y acepto las
                  <a href="#" class="text-primary" @click.prevent>
                    reglas del sorteo
                  </a>
                </div>
              </template>
            </v-checkbox>

            <v-btn
              color="primary"
              size="x-large"
              block
              :disabled="!acceptRules || loading"
              :loading="loading"
              @click="generateTicket"
              rounded="lg"
              class="mt-2"
            >
              <v-icon start>mdi-ticket-confirmation</v-icon>
              Generar Mi Boleto
            </v-btn>

            <div class="text-center mt-4">
              <v-chip size="small" color="success" variant="outlined">
                <v-icon start size="small">mdi-lock</v-icon>
                Proceso 100% seguro
              </v-chip>
            </div>
          </v-card-text>
        </v-card>

        <!-- Ticket Card (After generation) -->
        <v-card v-else elevation="8" rounded="lg" class="ticket-card">
          <v-card-text class="pa-6">
            <div class="text-center mb-4">
              <v-icon color="success" size="64">mdi-check-circle</v-icon>
              <h3 class="text-h5 font-weight-bold mt-2">¡Boleto Generado!</h3>
              <p class="text-body-2 text-grey-darken-1">
                Tu participación ha sido registrada exitosamente
              </p>
            </div>

            <v-divider class="my-4"></v-divider>

            <!-- Ticket Info -->
            <div class="ticket-info mb-4">
              <div class="d-flex justify-space-between align-center mb-2">
                <span class="text-body-2 text-grey-darken-1">Número de boleto:</span>
                <span class="text-h6 font-weight-bold text-primary">{{ ticket.number }}</span>
              </div>
              <div class="d-flex justify-space-between align-center mb-2">
                <span class="text-body-2 text-grey-darken-1">Fecha de emisión:</span>
                <span class="text-body-2 font-weight-medium">{{ ticket.date }}</span>
              </div>
              <div class="d-flex justify-space-between align-center">
                <span class="text-body-2 text-grey-darken-1">ID único:</span>
                <span class="text-caption font-weight-medium">{{ ticket.id }}</span>
              </div>
            </div>

            <!-- QR Code -->
            <div class="qr-container text-center pa-4 bg-white rounded-lg mb-4">
              <div ref="qrCodeElement" class="d-flex justify-center"></div>
              <p class="text-caption text-grey-darken-1 mt-2 mb-0">
                Escanea este código para verificar tu boleto
              </p>
            </div>

            <!-- Actions -->
            <v-btn
              color="primary"
              variant="outlined"
              block
              size="large"
              @click="downloadTicket"
              class="mb-2"
              rounded="lg"
            >
              <v-icon start>mdi-download</v-icon>
              Descargar Boleto
            </v-btn>

            <v-btn
              color="secondary"
              variant="outlined"
              block
              size="large"
              @click="shareTicket"
              rounded="lg"
            >
              <v-icon start>mdi-share-variant</v-icon>
              Compartir
            </v-btn>

            <v-alert
              type="success"
              variant="tonal"
              class="mt-4"
            >
              <div class="text-body-2">
                <strong>¡Importante!</strong> Guarda este boleto en un lugar seguro. 
                Lo necesitarás para reclamar tu premio si resultas ganador.
              </div>
            </v-alert>
          </v-card-text>
        </v-card>

        <!-- Info Cards -->
        <v-row class="mt-4">
          <v-col cols="12" sm="6">
            <v-card class="pa-4 text-center h-100" elevation="2" rounded="lg">
              <v-icon color="success" size="40" class="mb-2">mdi-shield-check</v-icon>
              <h4 class="text-subtitle-1 font-weight-bold mb-1">Verificación</h4>
              <p class="text-caption text-grey-darken-1 mb-0">
                Proceso transparente y verificable
              </p>
            </v-card>
          </v-col>
          <v-col cols="12" sm="6">
            <v-card class="pa-4 text-center h-100" elevation="2" rounded="lg">
              <v-icon color="primary" size="40" class="mb-2">mdi-email-fast</v-icon>
              <h4 class="text-subtitle-1 font-weight-bold mb-1">Notificación</h4>
              <p class="text-caption text-grey-darken-1 mb-0">
                Te avisaremos del resultado
              </p>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <!-- Related Sorteos -->
    <v-row class="mt-12">
      <v-col cols="12">
        <h2 class="text-h5 font-weight-bold mb-4">Otros Sorteos que te Pueden Interesar</h2>
      </v-col>
      
      <v-col
        v-for="related in relatedSorteos"
        :key="related.id"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card class="h-100" elevation="4" rounded="lg" hover>
          <v-img :src="related.image" height="180" cover></v-img>
          <v-card-text>
            <v-chip size="small" :color="getCategoryColor(related.category)" class="mb-2">
              {{ related.category }}
            </v-chip>
            <h4 class="text-h6 font-weight-bold mb-2">{{ related.title }}</h4>
            <div class="text-h6 text-primary font-weight-bold">
              ${{ related.value.toLocaleString() }}
            </div>
          </v-card-text>
          <v-card-actions class="px-4 pb-4">
            <v-btn
              :to="`/sorteos/${related.id}`"
              color="primary"
              variant="outlined"
              block
              rounded="lg"
            >
              Ver detalles
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import QRCode from 'qrcode'

definePageMeta({
  layout: 'default'
})

const route = useRoute()
const sorteoId = Number(route.params.id)

// State
const acceptRules = ref(false)
const loading = ref(false)
const ticketGenerated = ref(false)
const qrCodeElement = ref<HTMLElement | null>(null)

const ticket = reactive({
  number: '',
  id: '',
  date: '',
  qrData: ''
})

// Mock sorteo data
const sorteo = computed(() => {
  const sorteos = [
    {
      id: 1,
      title: 'iPhone 15 Pro Max',
      fullDescription: 'El iPhone 15 Pro Max es el smartphone más avanzado de Apple. Con su revolucionario chip A17 Pro, cámara de 48MP con zoom óptico 5x, pantalla Super Retina XDR de 6.7", y resistencia al agua IP68, este dispositivo redefine lo que un smartphone puede hacer.',
      image: 'https://images.unsplash.com/photo-1696446702738-deb8c5f6edee?w=800&h=600&fit=crop',
      category: 'Tecnología',
      value: 1299,
      participants: 234,
      ticketsAvailable: 766,
      daysLeft: 7,
      progress: 65,
      status: 'active',
      drawDate: '25 de Diciembre, 2025',
      features: [
        'Chip A17 Pro de última generación',
        '256GB de almacenamiento',
        'Cámara principal de 48MP',
        'Pantalla Super Retina XDR 6.7"',
        'Batería de larga duración',
        'Resistencia al agua IP68',
        '1 año de garantía Apple'
      ]
    },
    {
      id: 2,
      title: 'PlayStation 5',
      fullDescription: 'Experimenta una nueva generación de videojuegos con la PlayStation 5. Disfruta de gráficos increíbles con trazado de rayos, tiempos de carga ultrarrápidos con SSD, audio 3D inmersivo y el innovador control DualSense con retroalimentación háptica.',
      image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&h=600&fit=crop',
      category: 'Tecnología',
      value: 599,
      participants: 456,
      ticketsAvailable: 544,
      daysLeft: 3,
      progress: 83,
      status: 'active',
      drawDate: '20 de Diciembre, 2025',
      features: [
        'Consola de nueva generación',
        '2 controles DualSense incluidos',
        'Juego AAA de regalo',
        'Gráficos 4K con trazado de rayos',
        'SSD ultra rápido 825GB',
        'Audio 3D Tempest',
        'Garantía oficial'
      ]
    }
  ]
  
  return sorteos.find(s => s.id === sorteoId) || sorteos[0]
})

const relatedSorteos = ref([
  {
    id: 3,
    title: 'Apple Watch Series 9',
    image: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&h=300&fit=crop',
    category: 'Tecnología',
    value: 429
  },
  {
    id: 4,
    title: 'MacBook Air M2',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop',
    category: 'Tecnología',
    value: 1499
  },
  {
    id: 5,
    title: 'Samsung Smart TV 65"',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop',
    category: 'Hogar',
    value: 1299
  }
])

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

const generateTicket = async () => {
  loading.value = true

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500))

  // Generate ticket data
  const ticketNumber = `ST-${sorteoId}-${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`
  const ticketId = `${Date.now()}-${Math.random().toString(36).substring(7)}`
  const currentDate = new Date().toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  })

  ticket.number = ticketNumber
  ticket.id = ticketId
  ticket.date = currentDate
  ticket.qrData = JSON.stringify({
    sorteoId: sorteoId,
    ticketNumber: ticketNumber,
    ticketId: ticketId,
    date: currentDate,
    sorteo: sorteo.value.title
  })

  ticketGenerated.value = true
  loading.value = false

  // Generate QR Code
  nextTick(() => {
    if (qrCodeElement.value) {
      QRCode.toCanvas(ticket.qrData, {
        width: 250,
        margin: 2,
        color: {
          dark: '#6366F1',
          light: '#FFFFFF'
        }
      }, (error, canvas) => {
        if (error) {
          console.error('Error generating QR code:', error)
          return
        }
        qrCodeElement.value?.appendChild(canvas)
      })
    }
  })
}

const downloadTicket = () => {
  // Create a simple ticket image/PDF download simulation
  const ticketData = `
Sorteo: ${sorteo.value.title}
Número de Boleto: ${ticket.number}
ID: ${ticket.id}
Fecha: ${ticket.date}
Sorteo el: ${sorteo.value.drawDate}
  `.trim()

  const blob = new Blob([ticketData], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `boleto-${ticket.number}.txt`
  link.click()
  URL.revokeObjectURL(url)
}

const shareTicket = () => {
  if (navigator.share) {
    navigator.share({
      title: 'Mi Boleto de Sorteo',
      text: `¡Participo en el sorteo de ${sorteo.value.title}! Boleto: ${ticket.number}`,
      url: window.location.href
    })
  } else {
    // Fallback: copy to clipboard
    navigator.clipboard.writeText(
      `¡Participo en el sorteo de ${sorteo.value.title}! Boleto: ${ticket.number}\n${window.location.href}`
    )
  }
}

useHead({
  title: `${sorteo.value.title} - Sorteos QR`,
  meta: [
    { 
      name: 'description', 
      content: `Participa en el sorteo de ${sorteo.value.title} por $${sorteo.value.toLocaleString()}. Genera tu boleto con código QR ahora.` 
    }
  ]
})
</script>

<style scoped>
.ticket-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.ticket-card .v-card-text {
  background: white;
  border-radius: 12px;
  color: inherit;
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
</style>

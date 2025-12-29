<template>
  <v-container>
    <!-- Hero Section -->
    <v-row class="mt-4 mt-md-8 align-center" justify="center">
      <v-col cols="12" md="6" class="text-center text-md-left">
        <h1 class="text-h3 text-md-h2 font-weight-bold mb-4">
          Participa en Sorteos
          <span class="text-primary">Digitales</span>
        </h1>
        <p class="text-h6 text-md-h5 text-grey-darken-1 mb-6">
          Genera tu boleto con código QR y participa por increíbles premios de forma rápida y segura
        </p>
        <div class="d-flex flex-column flex-sm-row gap-3 justify-center justify-md-start">
          <v-btn 
            to="/registro"
            color="primary" 
            size="x-large"
            rounded="lg"
            elevation="2"
          >
            <v-icon start>mdi-account-plus</v-icon>
            Registrarme Ahora
          </v-btn>
          <v-btn 
            to="/sorteos"
            variant="outlined" 
            color="primary"
            size="x-large"
            rounded="lg"
          >
            <v-icon start>mdi-gift</v-icon>
            Ver Sorteos
          </v-btn>
        </div>
      </v-col>
      <v-col cols="12" md="6" class="text-center">
        <v-img
          src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=600&h=600&fit=crop"
          max-width="500"
          class="mx-auto rounded-lg"
          cover
        ></v-img>
      </v-col>
    </v-row>

    <!-- Features Section -->
    <v-row class="my-12 my-md-16">
      <v-col cols="12" class="text-center mb-8">
        <h2 class="text-h4 font-weight-bold mb-3">¿Cómo Funciona?</h2>
        <p class="text-h6 text-grey-darken-1">
          Participa en 3 simples pasos
        </p>
      </v-col>

      <v-col 
        v-for="(step, index) in steps" 
        :key="index"
        cols="12" 
        sm="6" 
        md="4"
      >
        <v-card 
          class="pa-6 h-100 text-center" 
          elevation="4"
          rounded="lg"
          hover
        >
          <v-avatar 
            :color="step.color" 
            size="80" 
            class="mb-4"
          >
            <v-icon size="40" color="white">{{ step.icon }}</v-icon>
          </v-avatar>
          <h3 class="text-h5 font-weight-bold mb-3">
            {{ index + 1 }}. {{ step.title }}
          </h3>
          <p class="text-body-1 text-grey-darken-1">
            {{ step.description }}
          </p>
        </v-card>
      </v-col>
    </v-row>

    <!-- Benefits Section -->
    <v-row class="my-12 my-md-16">
      <v-col cols="12" md="6" order="2" order-md="1">
        <h2 class="text-h4 font-weight-bold mb-4">
          Sorteos Transparentes y Seguros
        </h2>
        <v-list bg-color="transparent">
          <v-list-item
            v-for="(benefit, index) in benefits"
            :key="index"
            class="px-0 mb-2"
          >
            <template v-slot:prepend>
              <v-icon 
                :color="benefit.color" 
                size="32"
                class="mr-2"
              >
                {{ benefit.icon }}
              </v-icon>
            </template>
            <v-list-item-title class="text-h6 font-weight-medium">
              {{ benefit.title }}
            </v-list-item-title>
            <v-list-item-subtitle class="text-body-1 mt-1">
              {{ benefit.description }}
            </v-list-item-subtitle>
          </v-list-item>
        </v-list>
      </v-col>
      <v-col cols="12" md="6" order="1" order-md="2" class="text-center">
        <v-img
          src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop"
          max-width="500"
          class="mx-auto rounded-lg"
          cover
        ></v-img>
      </v-col>
    </v-row>

    <!-- CTA Section -->
    <v-row class="my-12 my-md-16" justify="center">
      <v-col cols="12" md="10" lg="8">
        <v-card 
          color="primary" 
          class="pa-8 pa-md-12 text-center"
          rounded="xl"
          elevation="8"
        >
          <h2 class="text-h4 text-md-h3 font-weight-bold text-white mb-4">
            ¿Listo para Ganar?
          </h2>
          <p class="text-h6 text-white mb-6 opacity-90">
            Regístrate ahora y obtén tu primer boleto gratuito
          </p>
          <v-btn 
            to="/registro"
            color="white" 
            size="x-large"
            rounded="lg"
            elevation="0"
          >
            <v-icon start>mdi-rocket-launch</v-icon>
            Comenzar Ahora
          </v-btn>
        </v-card>
      </v-col>
    </v-row>

    <!-- Stats Section -->
    <v-row class="my-12 text-center" justify="center">
      <v-col 
        v-for="(stat, index) in stats" 
        :key="index"
        cols="6" 
        md="3"
      >
        <div>
          <h3 class="text-h3 text-md-h2 font-weight-bold text-primary mb-2">
            {{ stat.value }}
          </h3>
          <p class="text-h6 text-grey-darken-1">
            {{ stat.label }}
          </p>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default'
})

const steps = [
  {
    title: 'Regístrate',
    description: 'Crea tu cuenta con tu correo electrónico de forma rápida y sencilla.',
    icon: 'mdi-account-plus',
    color: 'primary'
  },
  {
    title: 'Elige un Sorteo',
    description: 'Explora nuestros sorteos activos y selecciona el premio que quieras ganar.',
    icon: 'mdi-gift',
    color: 'secondary'
  },
  {
    title: 'Obtén tu Boleto QR',
    description: 'Recibe tu boleto digital con código QR único para participar en el sorteo.',
    icon: 'mdi-qrcode',
    color: 'accent'
  }
]

const benefits = [
  {
    title: 'Boletos Digitales',
    description: 'Tu boleto siempre disponible en formato digital con código QR único',
    icon: 'mdi-cellphone-check',
    color: 'success'
  },
  {
    title: 'Proceso Transparente',
    description: 'Sorteos verificables y resultados en tiempo real',
    icon: 'mdi-shield-check',
    color: 'info'
  },
  {
    title: 'Fácil y Rápido',
    description: 'Participa en segundos desde cualquier dispositivo',
    icon: 'mdi-lightning-bolt',
    color: 'warning'
  },
  {
    title: 'Premios Increíbles',
    description: 'Productos de alta calidad y valor garantizado',
    icon: 'mdi-trophy',
    color: 'secondary'
  }
]

const stats = [
  { value: '1000+', label: 'Usuarios' },
  { value: '50+', label: 'Sorteos' },
  { value: '200+', label: 'Ganadores' },
  { value: '98%', label: 'Satisfacción' }
]

useHead({
  title: 'Inicio - Sorteos QR',
  meta: [
    { name: 'description', content: 'Participa en sorteos digitales con boletos QR. Fácil, rápido y seguro.' }
  ]
})
</script>

<style scoped>
.gap-3 {
  gap: 12px;
}
</style>

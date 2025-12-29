<template>
  <v-container class="fill-height d-flex align-center" style="min-height: calc(100vh - 200px)">
    <v-row justify="center">
      <v-col cols="12" sm="10" md="8" lg="6" xl="5">
        <v-card 
          class="pa-4 pa-md-8" 
          elevation="8"
          rounded="xl"
        >
          <!-- Header -->
          <div class="text-center mb-6">
            <v-icon size="64" color="primary" class="mb-4">
              mdi-account-plus-outline
            </v-icon>
            <h1 class="text-h4 font-weight-bold mb-2">
              Crear Cuenta
            </h1>
            <p class="text-body-1 text-grey-darken-1">
              Regístrate para participar en nuestros sorteos
            </p>
          </div>

          <!-- Registration Form -->
          <v-form 
            ref="formRef"
            v-model="formValid"
            @submit.prevent="handleSubmit"
          >
            <v-text-field
              v-model="formData.name"
              label="Nombre completo"
              :rules="nameRules"
              prepend-inner-icon="mdi-account"
              variant="outlined"
              color="primary"
              class="mb-2"
              required
            ></v-text-field>

            <v-text-field
              v-model="formData.email"
              label="Correo electrónico"
              :rules="emailRules"
              prepend-inner-icon="mdi-email"
              variant="outlined"
              color="primary"
              type="email"
              class="mb-2"
              required
            ></v-text-field>

            <v-text-field
              v-model="formData.emailConfirm"
              label="Confirmar correo electrónico"
              :rules="emailConfirmRules"
              prepend-inner-icon="mdi-email-check"
              variant="outlined"
              color="primary"
              type="email"
              class="mb-2"
              required
            ></v-text-field>

            <v-text-field
              v-model="formData.phone"
              label="Teléfono (opcional)"
              :rules="phoneRules"
              prepend-inner-icon="mdi-phone"
              variant="outlined"
              color="primary"
              type="tel"
              class="mb-2"
            ></v-text-field>

            <v-checkbox
              v-model="formData.acceptTerms"
              :rules="termsRules"
              color="primary"
            >
              <template v-slot:label>
                <div class="text-body-2">
                  Acepto los 
                  <a href="#" class="text-primary text-decoration-none" @click.prevent>
                    términos y condiciones
                  </a>
                  y la
                  <a href="#" class="text-primary text-decoration-none" @click.prevent>
                    política de privacidad
                  </a>
                </div>
              </template>
            </v-checkbox>

            <v-checkbox
              v-model="formData.newsletter"
              color="primary"
              class="mt-n2"
            >
              <template v-slot:label>
                <div class="text-body-2">
                  Quiero recibir notificaciones sobre nuevos sorteos
                </div>
              </template>
            </v-checkbox>

            <!-- Submit Button -->
            <v-btn
              type="submit"
              color="primary"
              size="large"
              block
              :loading="loading"
              :disabled="!formValid"
              class="mt-4"
              rounded="lg"
            >
              <v-icon start>mdi-rocket-launch</v-icon>
              Crear Cuenta
            </v-btn>

            <!-- Already have account -->
            <div class="text-center mt-6">
              <p class="text-body-2 text-grey-darken-1">
                ¿Ya tienes una cuenta?
                <a href="#" class="text-primary text-decoration-none font-weight-medium">
                  Inicia sesión
                </a>
              </p>
            </div>
          </v-form>

          <!-- Success Message -->
          <v-alert
            v-if="showSuccess"
            type="success"
            variant="tonal"
            class="mt-4"
            closable
            @click:close="showSuccess = false"
          >
            <v-alert-title class="font-weight-bold">
              ¡Registro exitoso!
            </v-alert-title>
            <div class="text-body-2 mt-1">
              Hemos enviado un correo de confirmación a <strong>{{ formData.email }}</strong>
            </div>
          </v-alert>
        </v-card>

        <!-- Benefits Cards -->
        <v-row class="mt-6">
          <v-col 
            v-for="(benefit, index) in benefits"
            :key="index"
            cols="12"
            sm="4"
          >
            <v-card 
              class="pa-4 text-center h-100"
              elevation="2"
              rounded="lg"
            >
              <v-icon :color="benefit.color" size="40" class="mb-2">
                {{ benefit.icon }}
              </v-icon>
              <h4 class="text-subtitle-1 font-weight-bold mb-1">
                {{ benefit.title }}
              </h4>
              <p class="text-caption text-grey-darken-1">
                {{ benefit.description }}
              </p>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default'
})

const formRef = ref()
const formValid = ref(false)
const loading = ref(false)
const showSuccess = ref(false)

const formData = reactive({
  name: '',
  email: '',
  emailConfirm: '',
  phone: '',
  acceptTerms: false,
  newsletter: true
})

// Validation Rules
const nameRules = [
  (v: string) => !!v || 'El nombre es requerido',
  (v: string) => (v && v.length >= 3) || 'El nombre debe tener al menos 3 caracteres',
]

const emailRules = [
  (v: string) => !!v || 'El correo es requerido',
  (v: string) => /.+@.+\..+/.test(v) || 'El correo debe ser válido',
]

const emailConfirmRules = [
  (v: string) => !!v || 'Debes confirmar tu correo',
  (v: string) => v === formData.email || 'Los correos no coinciden',
]

const phoneRules = [
  (v: string) => !v || v.length >= 10 || 'El teléfono debe tener al menos 10 dígitos',
]

const termsRules = [
  (v: boolean) => !!v || 'Debes aceptar los términos y condiciones',
]

const benefits = [
  {
    title: 'Boleto Gratis',
    description: 'Tu primer boleto de regalo',
    icon: 'mdi-ticket',
    color: 'primary'
  },
  {
    title: 'Notificaciones',
    description: 'Entérate de nuevos sorteos',
    icon: 'mdi-bell',
    color: 'secondary'
  },
  {
    title: 'Soporte 24/7',
    description: 'Estamos aquí para ayudarte',
    icon: 'mdi-headset',
    color: 'accent'
  }
]

const handleSubmit = async () => {
  const { valid } = await formRef.value.validate()
  
  if (!valid) return

  loading.value = true

  // Simulate API call
  setTimeout(() => {
    loading.value = false
    showSuccess.value = true
    
    // Redirect to sorteos page after 2 seconds
    setTimeout(() => {
      navigateTo('/sorteos')
    }, 2000)
  }, 1500)
}

useHead({
  title: 'Registro - Sorteos QR',
  meta: [
    { name: 'description', content: 'Crea tu cuenta y participa en sorteos digitales con códigos QR' }
  ]
})
</script>

<style scoped>
.fill-height {
  min-height: calc(100vh - 200px);
}
</style>

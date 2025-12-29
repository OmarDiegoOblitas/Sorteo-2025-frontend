<template>
  <v-app>
    <v-app-bar color="primary" elevation="2" app>
      <v-container class="d-flex align-center py-0">
        <v-app-bar-title class="d-flex align-center cursor-pointer" @click="navigateTo('/')">
          <v-icon size="32" class="mr-2">mdi-ticket-confirmation</v-icon>
          <span class="text-h6 font-weight-bold">Sorteos QR</span>
        </v-app-bar-title>

        <v-spacer></v-spacer>

        <!-- Desktop Navigation -->
        <v-btn 
          v-for="item in navItems" 
          :key="item.to"
          :to="item.to"
          variant="text"
          class="d-none d-md-flex mx-1"
        >
          <v-icon :icon="item.icon" class="mr-1"></v-icon>
          {{ item.title }}
        </v-btn>

        <!-- Mobile Menu -->
        <v-app-bar-nav-icon 
          @click="drawer = !drawer" 
          class="d-flex d-md-none"
        ></v-app-bar-nav-icon>
      </v-container>
    </v-app-bar>

    <!-- Mobile Navigation Drawer -->
    <v-navigation-drawer 
      v-model="drawer" 
      temporary 
      location="right"
      class="d-flex d-md-none"
    >
      <v-list>
        <v-list-item
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          @click="drawer = false"
        >
          <template v-slot:prepend>
            <v-icon :icon="item.icon"></v-icon>
          </template>
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Main Content -->
    <v-main>
      <slot />
    </v-main>

    <!-- Footer -->
    <v-footer color="grey-darken-4" class="text-center d-flex flex-column">
      <div class="py-4 w-100">
        <v-container>
          <v-row>
            <v-col cols="12" md="4" class="text-center text-md-left">
              <h3 class="text-h6 mb-2">Sorteos QR</h3>
              <p class="text-caption">
                Plataforma de sorteos digitales con tecnología QR
              </p>
            </v-col>
            <v-col cols="12" md="4">
              <h3 class="text-h6 mb-2">Enlaces</h3>
              <div class="d-flex flex-column">
                <NuxtLink to="/" class="text-decoration-none text-white mb-1">Inicio</NuxtLink>
                <NuxtLink to="/sorteos" class="text-decoration-none text-white mb-1">Sorteos</NuxtLink>
                <NuxtLink to="/registro" class="text-decoration-none text-white mb-1">Registro</NuxtLink>
              </div>
            </v-col>
            <v-col cols="12" md="4">
              <h3 class="text-h6 mb-2">Síguenos</h3>
              <div>
                <v-btn icon variant="text" size="small">
                  <v-icon>mdi-facebook</v-icon>
                </v-btn>
                <v-btn icon variant="text" size="small">
                  <v-icon>mdi-twitter</v-icon>
                </v-btn>
                <v-btn icon variant="text" size="small">
                  <v-icon>mdi-instagram</v-icon>
                </v-btn>
              </div>
            </v-col>
          </v-row>
        </v-container>
      </div>
      <v-divider></v-divider>
      <div class="py-3 w-100">
        <p class="text-caption mb-0">
          © {{ new Date().getFullYear() }} Sorteos QR. Todos los derechos reservados.
        </p>
      </div>
    </v-footer>
  </v-app>
</template>

<script setup lang="ts">
const drawer = ref(false)

const navItems = [
  { title: 'Inicio', to: '/', icon: 'mdi-home' },
  { title: 'Sorteos', to: '/sorteos', icon: 'mdi-gift' },
  { title: 'Registro', to: '/registro', icon: 'mdi-account-plus' },
]
</script>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}
</style>

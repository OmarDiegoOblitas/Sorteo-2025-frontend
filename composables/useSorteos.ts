import type { Sorteo } from '~/types'

/**
 * Mock sorteos data
 * In a real application, this would come from an API
 */
export const useSorteos = () => {
  const sorteos = ref<Sorteo[]>([
    {
      id: 1,
      title: 'iPhone 15 Pro Max',
      description: 'El último modelo de Apple con 256GB de almacenamiento y pantalla Super Retina',
      fullDescription: 'El iPhone 15 Pro Max es el smartphone más avanzado de Apple. Con su revolucionario chip A17 Pro, cámara de 48MP con zoom óptico 5x, pantalla Super Retina XDR de 6.7", y resistencia al agua IP68.',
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
      description: 'Consola de videojuegos con 2 controles y juego incluido',
      fullDescription: 'Experimenta una nueva generación de videojuegos con la PlayStation 5. Disfruta de gráficos increíbles con trazado de rayos, tiempos de carga ultrarrápidos con SSD.',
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
  ])

  const getSorteoById = (id: number) => {
    return sorteos.value.find(s => s.id === id)
  }

  const getActiveSorteos = () => {
    return sorteos.value.filter(s => s.status === 'active')
  }

  const getSorteosByCategory = (category: string) => {
    return sorteos.value.filter(s => s.category === category)
  }

  return {
    sorteos,
    getSorteoById,
    getActiveSorteos,
    getSorteosByCategory
  }
}

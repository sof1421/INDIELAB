// ============================================================
// INDIE LAB ECUADOR — CONFIGURACIÓN EDITABLE
// Edita este archivo para actualizar contenido sin tocar el diseño.
// ============================================================

/** Webhook de Make.com (escenario → Google Sheets).
 *  Configura VITE_MAKE_WEBHOOK_URL en un archivo .env, o pega la URL aquí. */
export const MAKE_WEBHOOK_URL: string = import.meta.env.VITE_MAKE_WEBHOOK_URL ?? ''

export const CONVOCATORIA = {
  id: 'GENERACION-001',
  label: 'GENERACIÓN 001',
  estado: 'CONVOCATORIA PARA 2 BANDAS', // p. ej. 'CONVOCATORIA CERRADA'
  abierta: true,
}

/** Redes y contacto oficiales. Deja vacío ('') hasta tener las direcciones reales. */
export const SOCIAL = {
  instagram: '',
  email: '',
  youtube: '',
  spotify: '',
}

export const PRIVACY_URL = '/privacidad'

export const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1499364615650-ec38552f4f34?auto=format&fit=crop&w=2000&q=75',
  vision: 'https://images.unsplash.com/photo-1698769676386-7984304c8261?auto=format&fit=crop&w=1200&q=75',
  press: 'https://images.unsplash.com/photo-1618609377864-68609b857e90?auto=format&fit=crop&w=1000&q=70',
  live: 'https://images.unsplash.com/photo-1546707012-c46675f12716?auto=format&fit=crop&w=1000&q=70',
  release: 'https://images.unsplash.com/photo-1535406208535-1429839cfd13?auto=format&fit=crop&w=1000&q=70',
  gear: 'https://images.unsplash.com/photo-1601266289415-e7339a97d19b?auto=format&fit=crop&w=1400&q=70',
  stage: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?auto=format&fit=crop&w=1400&q=70',
}

export type Artist = {
  rol: string
  nombre?: string
  genero?: string
  ciudad?: string
  bio?: string
  foto?: string
  links?: { spotify?: string; instagram?: string; youtube?: string; contacto?: string }
  confirmada: boolean
}

/** Catálogo de artistas. Completa los datos solo con información real y autorizada. */
export const ARTISTS: Artist[] = [
  { rol: 'BANDA FUNDADORA', confirmada: false, bio: 'Espacio preparado para incorporar próximamente el nombre, fotografía y descripción auténticos de la banda inicial.' },
  { rol: 'PRÓXIMA BANDA', confirmada: false, bio: 'Convocatoria abierta.' },
  { rol: 'PRÓXIMA BANDA', confirmada: false, bio: 'Convocatoria abierta.' },
]

/** Eventos confirmados (vacío hasta confirmar). */
export const EVENTS: { titulo: string; fecha: string; lugar: string; url?: string }[] = []

/** Aliados reales con acuerdo firmado (vacío hasta confirmar). */
export const PARTNERS: { nombre: string; logo?: string; url?: string }[] = []

/** Noticias o resultados reales. */
export const NEWS: { titulo: string; fecha: string; texto: string }[] = []

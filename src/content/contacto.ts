/** Canales oficiales del club. Se completan únicamente con información confirmada. */
export interface ContactoOficial {
  whatsapp: string;
  correo: string;
  instagram: string;
  facebook: string;
}

/**
 * API compartida de canales oficiales.
 * Todos los destinos permanecen vacíos hasta su confirmación por el club.
 */
export const contacto: ContactoOficial = {
  whatsapp: '',
  correo: '',
  instagram: '',
  facebook: '',
};

export const ubicacion = 'Bogotá, Colombia';

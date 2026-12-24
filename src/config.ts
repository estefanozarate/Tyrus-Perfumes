/** Datos de la tienda. Todo lo que cambia con el negocio vive aquí. */
export const TIENDA = {
  nombre: 'Tyrus Essence',
  instagram: 'tyrusessence.pe',
  tiktok: 'tyrus.essence',

  /** Con código de país y sin "+", por ejemplo '51987654321'.
   *  Si está vacío, los pedidos se envían por Instagram. */
  whatsapp: '51912647998',
  /** Mensaje que aparece escrito al tocar el botón flotante. */
  whatsappSaludo: 'Hola estoy interesado en un perfume...',

  /** URL que recibe un POST con { email } (Mailchimp, Formspree, tu API).
   *  Si está vacía, el formulario avisa que el boletín aún no está activo. */
  boletinUrl: '',
}

/** Precio total por 1, 2 y 3 decants de cada tamaño, en soles. */
export const PACKS_DECANT = {
  '5': [25, 45, 65],
  '10': [40, 75, 105],
} as const

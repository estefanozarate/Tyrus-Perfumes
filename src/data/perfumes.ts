export type Familia = 'citrico' | 'amaderado' | 'floral' | 'oriental'
export type Genero = 'masculino' | 'femenino' | 'unisex'

export interface Perfume {
  id: string
  nombre: string
  casa: string
  concentracion: string
  ml: number
  precio: number
  familias: Familia[]
  genero: Genero
  descripcion: string
  notas: { salida: string[]; corazon: string[]; fondo: string[] }
  /** Archivo en /public/perfumes. Sin foto se muestra el monograma. */
  foto?: string
  /** 'frasco': recorte sobre fondo transparente. 'mano': foto en mano con bordes fundidos. */
  tipoFoto?: 'frasco' | 'mano'
  /** Color del perfume: tiñe la luz detrás del frasco. */
  tono: string
}

export const FAMILIAS: { id: Familia; nombre: string; descripcion: string; perfume: string }[] = [
  { id: 'citrico', nombre: 'Cítrico', descripcion: 'Bergamota, limón y notas marinas. Limpio, para el día y el calor.', perfume: 'hawas-verde' },
  { id: 'amaderado', nombre: 'Amaderado', descripcion: 'Cedro, vetiver y guayaco. Seco, sobrio y de buena estela.', perfume: 'liquid-brun' },
  { id: 'floral', nombre: 'Floral', descripcion: 'Orquídea, jazmín y rosa. Suave, envolvente y luminoso.', perfume: 'lattafa-yara' },
  { id: 'oriental', nombre: 'Oriental y especiado', descripcion: 'Vainilla bourbon, canela y ámbar. Cálido, hecho para la noche.', perfume: 'asad-bourbon' },
]

export const GENEROS: { id: Genero; nombre: string }[] = [
  { id: 'unisex', nombre: 'Unisex' },
  { id: 'femenino', nombre: 'Femenino' },
  { id: 'masculino', nombre: 'Masculino' },
]

const EDP = 'Eau de Parfum'

export const PERFUMES: Perfume[] = [
  {
    id: 'club-de-nuit-untold', nombre: 'Club de Nuit Untold', casa: 'Armaf', concentracion: EDP, ml: 105, precio: 220,
    familias: ['amaderado', 'floral'], genero: 'unisex', tono: '#a3286a', foto: 'club-de-nuit-untold', tipoFoto: 'frasco',
    descripcion: 'Azafrán y jazmín sobre un ámbar casi caramelizado. Entra dulce, se vuelve madera y deja una estela que se reconoce antes de verte.',
    notas: { salida: ['Azafrán', 'Jazmín'], corazon: ['Madera de ámbar', 'Ámbar gris'], fondo: ['Resina de abeto', 'Cedro'] },
  },
  {
    id: 'hawas-ice', nombre: 'Hawas Ice', casa: 'Rasasi', concentracion: EDP, ml: 100, precio: 160,
    familias: ['citrico'], genero: 'masculino', tono: '#3f7fc4', foto: 'hawas-ice', tipoFoto: 'frasco',
    descripcion: 'Manzana helada y cítricos italianos con un toque de anís. Frío al primer spray, jugoso después y limpio todo el día.',
    notas: { salida: ['Manzana', 'Bergamota', 'Limón', 'Anís estrellado'], corazon: ['Ciruela', 'Flor de azahar', 'Cardamomo'], fondo: ['Almizcle', 'Ámbar', 'Musgo', 'Madera de deriva'] },
  },
  {
    id: 'liquid-brun', nombre: 'Liquid Brun', casa: 'French Avenue', concentracion: EDP, ml: 100, precio: 169,
    familias: ['oriental', 'amaderado'], genero: 'unisex', tono: '#b5633a', foto: 'liquid-brun', tipoFoto: 'frasco',
    descripcion: 'Canela y cardamomo que se funden en vainilla bourbon y praliné. Goloso sin empalagar, con un fondo de madera tibia.',
    notas: { salida: ['Canela', 'Cardamomo', 'Flor de azahar', 'Bergamota'], corazon: ['Vainilla bourbon', 'Elemí'], fondo: ['Praliné', 'Ambroxan', 'Guayaco', 'Almizcle'] },
  },
  {
    id: 'lattafa-yara', nombre: 'Lattafa Yara', casa: 'Lattafa', concentracion: EDP, ml: 100, precio: 140,
    familias: ['floral'], genero: 'femenino', tono: '#d98a98', foto: 'lattafa-yara', tipoFoto: 'frasco',
    descripcion: 'Orquídea y mandarina sobre frutas tropicales y vainilla. Cremoso y dulce, como un postre servido entre flores.',
    notas: { salida: ['Heliotropo', 'Orquídea', 'Mandarina'], corazon: ['Acorde gourmand', 'Frutas tropicales'], fondo: ['Vainilla', 'Sándalo', 'Almizcle'] },
  },
  {
    id: 'hawas-malibu', nombre: 'Hawas Malibu', casa: 'Rasasi', concentracion: EDP, ml: 100, precio: 180,
    familias: ['citrico', 'oriental'], genero: 'masculino', tono: '#12806f', foto: 'hawas-malibu', tipoFoto: 'frasco',
    descripcion: 'Piña, naranja y toronja al sol, con lavanda y haba tonka al caer la tarde. Un verano que termina en la noche.',
    notas: { salida: ['Piña', 'Naranja', 'Toronja'], corazon: ['Lirio', 'Lavanda', 'Ámbar'], fondo: ['Haba tonka', 'Cashmeran', 'Almizcle', 'Pachulí'] },
  },
  {
    id: 'asad-bourbon', nombre: 'Asad Bourbon', casa: 'Lattafa', concentracion: EDP, ml: 100, precio: 150,
    familias: ['oriental'], genero: 'unisex', tono: '#9a5434', foto: 'asad-bourbon', tipoFoto: 'frasco',
    descripcion: 'Cacao amargo y nuez moscada con vainilla bourbon. Denso y especiado, ideal para noches frías y ropa oscura.',
    notas: { salida: ['Pimienta rosa', 'Lavanda', 'Ciruela mirabel'], corazon: ['Cacao', 'Davana', 'Nuez moscada'], fondo: ['Vainilla bourbon', 'Ámbar', 'Vetiver'] },
  },
  {
    id: '9am-dive', nombre: '9am Dive', casa: 'Afnan', concentracion: EDP, ml: 100, precio: 160,
    familias: ['citrico', 'amaderado'], genero: 'unisex', tono: '#1f8f7a', foto: '9am-dive', tipoFoto: 'frasco',
    descripcion: 'Menta y limón como un chapuzón temprano, con incienso y cedro debajo. Fresco, pero con profundidad.',
    notas: { salida: ['Limón', 'Menta', 'Grosella negra', 'Pimienta rosa'], corazon: ['Manzana', 'Cedro', 'Incienso'], fondo: ['Jengibre', 'Sándalo', 'Pachulí', 'Jazmín'] },
  },
  {
    id: 'hawas-for-him', nombre: 'Hawas For Him', casa: 'Rasasi', concentracion: EDP, ml: 100, precio: 160,
    familias: ['citrico'], genero: 'masculino', tono: '#7f74e0', foto: 'hawas-for-him', tipoFoto: 'frasco',
    descripcion: 'El Hawas original: manzana y canela sobre notas acuáticas y ámbar gris. Dulce, marino y muy fácil de llevar.',
    notas: { salida: ['Manzana', 'Bergamota', 'Limón', 'Canela'], corazon: ['Notas acuáticas', 'Ciruela', 'Flor de azahar', 'Cardamomo'], fondo: ['Ámbar gris', 'Almizcle', 'Pachulí', 'Madera de deriva'] },
  },
  {
    id: 'odyssey-limoni', nombre: 'Odyssey Limoni', casa: 'Armaf', concentracion: EDP, ml: 100, precio: 140,
    familias: ['citrico'], genero: 'unisex', tono: '#c9c02a', foto: 'odyssey-limoni', tipoFoto: 'mano',
    descripcion: 'Limón recién cortado, mandarina y jengibre con un fondo de té azul. Luminoso, ácido y lleno de energía.',
    notas: { salida: ['Limón', 'Naranja dulce', 'Bergamota', 'Mandarina'], corazon: ['Jengibre', 'Flor de azahar', 'Notas marinas'], fondo: ['Ámbar', 'Almizcle', 'Té azul'] },
  },
  {
    id: 'hawas-verde', nombre: 'Hawas Verde', casa: 'Rasasi', concentracion: EDP, ml: 100, precio: 210,
    familias: ['citrico'], genero: 'masculino', tono: '#4fae5c', foto: 'hawas-verde', tipoFoto: 'frasco',
    descripcion: 'Lima y manzana verde con romero machacado. Verde de verdad, con un pachulí suave que lo asienta en la piel.',
    notas: { salida: ['Lima', 'Manzana verde'], corazon: ['Romero', 'Notas herbales'], fondo: ['Pachulí', 'Ámbar'] },
  },
  {
    id: 'odyssey-aqua', nombre: 'Odyssey Aqua', casa: 'Armaf', concentracion: EDP, ml: 100, precio: 189,
    familias: ['citrico', 'amaderado'], genero: 'masculino', tono: '#4aa58a', foto: 'odyssey-aqua', tipoFoto: 'mano',
    descripcion: 'Naranja y toronja con menta fría, sobre ciprés y ambroxan. Recién duchado, pero con carácter.',
    notas: { salida: ['Naranja', 'Toronja', 'Artemisa'], corazon: ['Menta', 'Lavanda'], fondo: ['Ambroxan', 'Ciprés', 'Pachulí'] },
  },
  {
    id: 'club-de-nuit-elite', nombre: 'Club de Nuit Elite', casa: 'Armaf', concentracion: EDP, ml: 100, precio: 220,
    familias: ['amaderado', 'floral'], genero: 'masculino', tono: '#c89b55',
    descripcion: 'Té verde y pimienta de Sichuan que se abren a una rosa de mayo muy limpia, con vetiver y cachemira en el fondo.',
    notas: { salida: ['Té verde', 'Bergamota', 'Manzana', 'Pimienta de Sichuan'], corazon: ['Rosa de mayo', 'Grosella negra', 'Geranio'], fondo: ['Vetiver', 'Cedro', 'Cashmeran', 'Ámbar'] },
  },
  {
    id: 'jean-lowe-immortal', nombre: 'Jean Lowe Immortal', casa: 'Maison Alhambra', concentracion: EDP, ml: 100, precio: 179,
    familias: ['citrico'], genero: 'masculino', tono: '#d9c74a', foto: 'jean-lowe-immortal', tipoFoto: 'frasco',
    descripcion: 'Toronja y jengibre chispeantes, romero y sal, y un ámbar seco que dura. Elegante sin esfuerzo.',
    notas: { salida: ['Toronja', 'Jengibre', 'Bergamota'], corazon: ['Notas acuáticas', 'Romero', 'Salvia', 'Geranio'], fondo: ['Ambroxan', 'Ámbar', 'Ládano'] },
  },
  {
    id: 'odyssey-nexus', nombre: 'Odyssey Nexus', casa: 'Armaf', concentracion: EDP, ml: 100, precio: 200,
    familias: ['citrico', 'amaderado'], genero: 'masculino', tono: '#4a6d93', foto: 'odyssey-nexus', tipoFoto: 'frasco',
    descripcion: 'Brisa marina y mandarina, hierbas frescas y un final de incienso. Mar abierto con humo en el horizonte.',
    notas: { salida: ['Bergamota', 'Mandarina', 'Notas marinas'], corazon: ['Salvia', 'Romero', 'Geranio', 'Jengibre'], fondo: ['Incienso', 'Pachulí', 'Notas balsámicas'] },
  },
  {
    id: 'odyssey-mega', nombre: 'Odyssey Mega', casa: 'Armaf', concentracion: EDP, ml: 100, precio: 160,
    familias: ['amaderado'], genero: 'masculino', tono: '#cf9a1c', foto: 'odyssey-mega', tipoFoto: 'mano',
    descripcion: 'Piña y jengibre con salvia sobre cedro y vetiver. Vibrante en la salida, amaderado y firme al secar.',
    notas: { salida: ['Naranja', 'Bergamota', 'Limón', 'Jengibre', 'Menta'], corazon: ['Piña', 'Enebro', 'Salvia', 'Geranio'], fondo: ['Almizcle', 'Haba tonka', 'Cedro', 'Vetiver'] },
  },
]

export const buscarPerfume = (id: string) => PERFUMES.find((p) => p.id === id)!
export const nombreFamilia = (id: Familia) => FAMILIAS.find((f) => f.id === id)!.nombre
export const nombreGenero = (id: Genero) => GENEROS.find((g) => g.id === id)!.nombre

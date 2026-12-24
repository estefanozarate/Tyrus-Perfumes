import { AnimatePresence, MotionConfig } from 'framer-motion'
import { ProveedorTienda, useTienda } from './lib/tienda'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Familias } from './components/Familias'
import { Catalogo } from './components/Catalogo'
import { Decants } from './components/Decants'
import { Filosofia } from './components/Filosofia'
import { Footer } from './components/Footer'
import { DetallePerfume } from './components/DetallePerfume'
import { Carrito } from './components/Carrito'
import { Aviso } from './components/Aviso'
import { BotonWhatsapp } from './components/BotonWhatsapp'

function Pagina() {
  const { detalle, carritoAbierto } = useTienda()
  return (
    <>
      <a href="#catalogo" className="sr-only z-100 bg-champan px-4 py-3 text-noche focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Saltar al catálogo
      </a>
      <Navbar />
      <main>
        <Hero />
        <Familias />
        <Catalogo />
        <Decants />
        <Filosofia />
      </main>
      <Footer />
      <AnimatePresence>{detalle && <DetallePerfume key={detalle} id={detalle} />}</AnimatePresence>
      <AnimatePresence>{carritoAbierto && <Carrito />}</AnimatePresence>
      <BotonWhatsapp />
      <Aviso />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: [0.22, 0.8, 0.24, 1] }}>
      <ProveedorTienda>
        <Pagina />
      </ProveedorTienda>
    </MotionConfig>
  )
}

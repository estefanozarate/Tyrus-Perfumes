const HECHOS = [
  { titulo: 'Fragancias 100% originales', texto: 'De las casas que ves en cada ficha: Rasasi, Armaf, Lattafa, Afnan, French Avenue y Maison Alhambra.' },
  { titulo: 'Decants preparados a mano', texto: 'Cada decant sale del frasco original y pasa a su atomizador uno por uno.' },
  { titulo: 'Empaque seguro y discreto', texto: 'Protegemos cada pedido y lo enviamos a todo Lima.' },
]

export function Filosofia() {
  return (
    <section id="nosotros" className="grid lg:grid-cols-2">
      <figure className="relative h-[88vw] max-h-[640px] overflow-hidden lg:h-auto lg:max-h-none lg:min-h-[860px]">
        <img src="./en-mano.webp" alt="Una mano sostiene un frasco de Hawas Malibu bajo la luz de la tarde" loading="lazy" width={1236} height={1420} className="absolute inset-0 size-full object-cover" />
      </figure>
      <div className="flex flex-col justify-center gap-12 px-[clamp(18px,6vw,104px)] py-20 md:py-28">
        <div>
          <h2 className="text-[clamp(2.4rem,4.6vw,4.4rem)] text-champan">Un perfume se entiende con las horas</h2>
          <div className="mt-6 grid max-w-[56ch] gap-4 text-lg">
            <p>La bergamota se va en minutos. La vainilla bourbon, el azafrán o el vetiver aparecen después y son los que se quedan contigo. Por eso elegimos fragancias por la calidad de su fondo y no solo por el primer spray.</p>
            <p>Y por eso existen nuestros decants: para que uses un perfume un día entero, en tu piel y a tu ritmo, antes de elegir el frasco.</p>
          </div>
        </div>
        <dl className="grid max-w-[56ch] gap-6">
          {HECHOS.map((h) => (
            <div key={h.titulo} className="border-t border-bronce/50 pt-5">
              <dt className="font-titulo text-2xl leading-tight">{h.titulo}</dt>
              <dd className="mt-1.5 text-arena">{h.texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

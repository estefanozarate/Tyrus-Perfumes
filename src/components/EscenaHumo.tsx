import { useEffect, useRef, useState } from 'react'

const VERTICES = `attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`

/* Deforma la fotografía solo donde la máscara lo permite: R = humo, G = agua. */
const FRAGMENTOS = `precision highp float;varying vec2 v;uniform sampler2D img,mask;uniform vec2 esc,foco;uniform float t,asp;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f(vec2 p){return n(p)*.6+n(p*2.1+7.)*.28+n(p*4.3+3.)*.12;}
void main(){
  vec2 u=v*esc+(1.-esc)*foco;vec2 q=vec2(u.x*asp,u.y);
  vec4 m=texture2D(mask,u);
  vec2 corriente=vec2(-.10,.055)*t;
  vec2 d=vec2(f(q*2.4+corriente)-.5,f(q*2.4+corriente+19.)-.5)*vec2(.045/asp,.085)*m.r;
  d+=vec2(f(q*6.+corriente*2.2+5.)-.5,f(q*6.+corriente*2.2+31.)-.5)*vec2(.010/asp,.018)*m.r;
  d.x+=(sin(u.y*340.-t*1.5+n(q*14.)*5.)*.0022+(n(vec2(q.x*5.,u.y*90.-t*.7))-.5)*.010)/asp*m.g;
  vec3 c=texture2D(img,u+d).rgb;
  float pulso=.78+.62*f(q*1.7+corriente*1.8+11.);
  c*=mix(1.,pulso,m.r);
  c*=mix(1.,.8+.5*n(vec2(q.x*7.-t*.25,u.y*60.+t*.5)),m.g);
  gl_FragColor=vec4(c,1.);
}`

interface Escena { imagen: string; mascara: string; ancho: number; alto: number; foco: [number, number] }

const ESCRITORIO: Escena = { imagen: './hero-escena.webp', mascara: './hero-escena-mask.png', ancho: 2589, alto: 1456, foco: [0.86, 0.72] }
const MOVIL: Escena = { imagen: './hero-escena-movil.webp', mascara: './hero-escena-movil-mask.png', ancho: 1085, alto: 1805, foco: [0.46, 0.62] }

const cargar = (src: string) =>
  new Promise<HTMLImageElement>((ok, mal) => {
    const i = new Image()
    i.onload = () => ok(i)
    i.onerror = mal
    i.src = src
  })

/** Anima la foto en WebGL. Devuelve la función de limpieza. */
function animar(lienzo: HTMLCanvasElement, e: Escena, listo: () => void) {
  let vivo = true
  let cuadro = 0
  let visible = true
  const gl = lienzo.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' })
  if (!gl) return () => {}

  const observador = new IntersectionObserver(([x]) => {
    const antes = visible
    visible = x.isIntersecting
    if (visible && !antes) cuadro = requestAnimationFrame(pintar)
  })
  let pintar: (ms: number) => void = () => {}

  Promise.all([cargar(e.imagen), cargar(e.mascara)])
    .then((fotos) => {
      if (!vivo) return
      const prog = gl.createProgram()!
      for (const [tipo, fuente] of [[gl.VERTEX_SHADER, VERTICES], [gl.FRAGMENT_SHADER, FRAGMENTOS]] as const) {
        const s = gl.createShader(tipo)!
        gl.shaderSource(s, fuente)
        gl.compileShader(s)
        gl.attachShader(prog, s)
      }
      gl.linkProgram(prog)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
      gl.useProgram(prog)
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
      const p = gl.getAttribLocation(prog, 'p')
      gl.enableVertexAttribArray(p)
      gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
      fotos.forEach((f, i) => {
        gl.activeTexture(gl.TEXTURE0 + i)
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
        for (const [k, val] of [
          [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
          [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
        ]) gl.texParameteri(gl.TEXTURE_2D, k, val)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, f)
      })
      const u = (nombre: string) => gl.getUniformLocation(prog, nombre)
      const asp = e.ancho / e.alto
      gl.uniform1i(u('img'), 0)
      gl.uniform1i(u('mask'), 1)
      gl.uniform2f(u('foco'), ...e.foco)
      gl.uniform1f(u('asp'), asp)
      const uT = u('t')
      const uEsc = u('esc')

      pintar = (ms) => {
        if (!vivo || !visible) return
        const dpr = Math.min(devicePixelRatio, 1.75)
        const w = Math.round(lienzo.clientWidth * dpr)
        const h = Math.round(lienzo.clientHeight * dpr)
        if (lienzo.width !== w || lienzo.height !== h) {
          lienzo.width = w
          lienzo.height = h
          gl.viewport(0, 0, w, h)
        }
        const c = w / h
        gl.uniform2f(uEsc, Math.min(1, c / asp), Math.min(1, asp / c)) // equivale a object-fit: cover
        gl.uniform1f(uT, ms / 1000)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
        cuadro = requestAnimationFrame(pintar)
      }
      cuadro = requestAnimationFrame((ms) => {
        pintar(ms)
        listo()
      })
      observador.observe(lienzo)
    })
    .catch(() => {})

  return () => {
    vivo = false
    cancelAnimationFrame(cuadro)
    observador.disconnect()
  }
}

/** Escena de marca: humo dorado, roca y agua. La imagen fija es el respaldo sin WebGL o con movimiento reducido. */
export function EscenaHumo() {
  const lienzo = useRef<HTMLCanvasElement>(null)
  const [movil, setMovil] = useState(() => matchMedia('(max-width: 767px)').matches)
  const [lista, setLista] = useState(false)
  const escena = movil ? MOVIL : ESCRITORIO

  useEffect(() => {
    const mq = matchMedia('(max-width: 767px)')
    const cambio = () => setMovil(mq.matches)
    mq.addEventListener('change', cambio)
    return () => mq.removeEventListener('change', cambio)
  }, [])

  useEffect(() => {
    setLista(false)
    if (!lienzo.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    return animar(lienzo.current, escena, () => setLista(true))
  }, [escena])

  return (
    <div aria-hidden className="absolute inset-x-0 top-0 h-[74%] md:h-full">
      <img
        src={escena.imagen} alt="" fetchPriority="high" width={escena.ancho} height={escena.alto}
        className="absolute inset-0 size-full object-cover"
        style={{ objectPosition: `${escena.foco[0] * 100}% ${escena.foco[1] * 100}%` }}
      />
      <canvas key={escena.imagen} ref={lienzo} className={`absolute inset-0 size-full transition-opacity duration-1000 ${lista ? 'opacity-100' : 'opacity-0'}`} />
    </div>
  )
}

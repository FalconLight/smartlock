import { useEffect, useState } from 'react'

const models = [
  { name: 'Rhi-Node 300', code: 'MHL-025', label: 'Conexiones de proximidad', size: '200', depth: '290 mm', mass: '4,5 kg', load: 'ANSI/SCTE 77 · TIER 8', ports: '8 × 2” + 4 × 1,3”', image: '300', use: 'Cámara compacta para redes de telecomunicaciones, con entradas divisibles para conductos existentes.', security: 'Cierre mecánico codificado.', extras: 'Husillo roscado o excéntrico, 4 posiciones para empalmes y accesorios de sellado.' },
  { name: 'Rhi-Node 400', code: 'MHL-026', label: 'Distribución local', size: '≈310', depth: '≈400 mm', mass: '≈8 kg', load: 'ANSI/SCTE 77 · TIER 8', ports: '8 × 2”', image: '400', use: 'Diseño modular de boca circular y base cuadrada. Organiza la reserva de fibra sin obstruir las entradas.', security: 'Cierre mecánico codificado. Cerradura mecatrónica con Smartkey opcional.', extras: 'Etiqueta RFID y accesorios para distintas configuraciones de conductos y sellado.' },
  { name: 'Rhi-Node Compact 600', code: 'MHL-024', label: 'Versatilidad para fibra', size: '600', depth: '685 mm', mass: '32 kg', load: 'EN124 B125 · ANSI/SCTE TIER 15*', ports: '8 × 110 mm', image: '600', use: 'Cámara cilíndrica modular para fibra soplada, con entradas divisibles e instalación sobre conductos existentes.', security: 'Cierre mecánico de serie. Cerradura mecatrónica y sensor IoT opcionales.', extras: 'Gestión de fibra y reserva de cable. *TIER 22 según fecha de fabricación; consultar ficha.' },
  { name: 'Rhi-Node 1000', code: 'MHL-027', label: 'Nodos de mayor capacidad', size: '≈650', depth: '≈924 mm · ampliable', mass: '≈98 kg', load: 'ANSI/SCTE 77 · TIER 22', ports: '12 × 4,33” + 4 × 6,3”', image: '1000', use: 'Solución modular de gran capacidad para telecomunicaciones y fibra soplada. Embalaje plano e instalación sobre conductos existentes.', security: 'Cierre mecánico codificado. Cerradura mecatrónica y monitorización IoT opcionales.', extras: 'Paneles de extensión de ≈150 mm, entradas adicionales y soportes para reserva de fibra.' },
  { name: 'DUFDC-001', code: '15U / 21U', label: 'Distribución en entorno seco', size: '600', depth: '1.000 / 1.354 mm', mass: '160 / 200 kg', load: 'EN124 B125 · ANSI/SCTE 77 TIER 22', ports: '14 entradas selladas de microducto 14/10', image: 'dufdc', use: 'Cámara estanca IP68 con rack extraíble de 19” (15U o 21U). Distribución de fibra bajo tierra sin ocupar espacio en superficie.', security: 'Cerradura mecatrónica con Smartkey y sensor NB-IoT de vibración, luz, temperatura y humedad.', extras: 'Doble tapa, extracción del rack con taladro y carga útil de 100 / 200 kg (15U / 21U).' },
]
const points = [{ x: 225, y: 154, model: 3, id: '01' }, { x: 423, y: 154, model: 1, id: '02' }, { x: 620, y: 154, model: 0, id: '03' }, { x: 423, y: 303, model: 1, id: '04' }, { x: 620, y: 303, model: 4, id: '05' }, { x: 225, y: 405, model: 0, id: '06' }, { x: 423, y: 405, model: 2, id: '07' }, { x: 620, y: 405, model: 1, id: '08' }]

// «Por qué Smartlock»: todo sale de las fichas técnicas del catálogo Smartlock.
const advantages = [
  { title: 'Modular y en embalaje plano', text: 'Paneles laterales, base, marco y tapa se unen con clips: viajan apilados en plano y se montan en obra sin maquinaria pesada. La Rhi-Node 1000 crece en altura con paneles de extensión de 150 mm.', facts: ['Montaje con clips', 'Altura ampliable'] },
  { title: 'Se instala sobre los ductos existentes', text: 'Las entradas partidas permiten colocar la cámara sobre conductos ya tendidos, sin cortar ni reinstalar cable. Las entradas vienen selladas con troquel y se abren solo donde hacen falta.', facts: ['Entradas partidas', 'Troquel sellado'] },
  { title: 'Materiales que no se corroen', text: 'Poliéster reforzado con 30 % de fibra de vidrio (GRP/SMC) estabilizado UV, placas termoplásticas, clips ABS y piezas metálicas de acero inoxidable 304. Ligera de manipular: la Rhi-Node 300 pesa 4,5 kg y ninguna pieza de la Compact 600 supera los 7 kg.', facts: ['GRP/SMC · 30 % fibra', 'Inox 304'] },
  { title: 'Resistencia certificada', text: 'Ensayadas según ANSI/SCTE 77 hasta TIER 22, EN124 Clase B125 y SANS 558 Heavy Duty. La DUFDC-001 es estanca IP68 y cada unidad pasa una prueba de aire presurizado en fábrica.', facts: ['Hasta TIER 22', 'IP68'] },
  { title: 'Acceso bajo control', text: 'Cierre mecánico codificado de serie y cerradura mecatrónica operada con Smartkey como opción. Tapa con relieve antideslizante y área de marca personalizable.', facts: ['Cierre codificado', 'Smartkey'] },
  { title: 'Monitorización IoT', text: 'Sensor ambiental que mide vibración e impacto, luz, temperatura y humedad, y genera alarmas al superar umbrales. Las alarmas se cruzan con el control de acceso para eliminar falsos positivos. Identificación única y posicionamiento GPS automático opcionales.', facts: ['NB-IoT', 'GPS · RFID'] },
  { title: 'Fibra ordenada toda la vida útil', text: 'Soportes para reserva de cable (4 por cámara) y kits de gestión de fibra. La reserva se guarda por encima de los ductos para no obstruir las entradas, y se pueden añadir cables en cualquier momento.', facts: ['4 soportes de reserva', 'Ampliación sin obra'] },
  { title: 'Fabricación con calidad asegurada', text: 'Todos los componentes se fabrican y prueban en una fábrica certificada ISO 9001, con 15 años de garantía del fabricante en toda la familia.', facts: ['ISO 9001', '15 años de garantía'] },
]
const keyFigures = [
  { value: '15', unit: 'años', label: 'de garantía del fabricante' },
  { value: 'TIER 22', unit: '', label: 'resistencia máxima ANSI/SCTE 77' },
  { value: 'IP68', unit: '', label: 'estanqueidad en la DUFDC-001' },
  { value: '30', unit: '%', label: 'de fibra de vidrio en el GRP' },
]
// true = de serie · 'opt' = opcional · false = no disponible
const featureRows: { label: string; values: (string | boolean)[] }[] = [
  { label: 'Resistencia', values: ['TIER 8', 'TIER 8', 'B125 · TIER 15–22', 'TIER 22', 'B125 · TIER 22 · IP68'] },
  { label: 'Cierre mecánico codificado', values: [true, true, true, true, false] },
  { label: 'Cerradura mecatrónica', values: [false, 'opt', 'opt', 'opt', true] },
  { label: 'Sensor IoT ambiental', values: [false, false, 'opt', 'opt', true] },
  { label: 'Identificación y GPS', values: [false, 'opt', 'opt', 'opt', false] },
  { label: 'Instalación sobre ductos existentes', values: [true, true, true, true, false] },
  { label: 'Altura ampliable', values: [false, false, false, true, false] },
  { label: 'Rack de 19” extraíble', values: [false, false, false, false, true] },
]

function FeatureCell({ value }: { value: string | boolean }) {
  if (value === true) return <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#811710] text-xs text-white" aria-label="De serie">✓</span>
  if (value === 'opt') return <span className="inline-flex rounded-full border border-[#c9aaa0] px-2 py-0.5 text-xs text-[#811710]">Opcional</span>
  if (value === false) return <span className="text-[#c4b5ae]" aria-label="No disponible">—</span>
  return <span className="text-xs font-medium">{value}</span>
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) { return <span aria-hidden="true">{diagonal ? '↗' : '↗'}</span> }

function Chamber({ small = false }: { small?: boolean }) {
  return <svg viewBox="0 0 520 450" role="img" aria-label="Ilustración técnica conceptual de una cámara prefabricada Smartlock" className={small ? 'h-24 w-28' : 'w-full max-w-[540px] drop-shadow-2xl'}>
    <defs>
      <linearGradient id="wall" x1="0" x2="1"><stop stopColor="#838b80" /><stop offset=".35" stopColor="#bdc3b6" /><stop offset="1" stopColor="#6c7567" /></linearGradient>
      <linearGradient id="top" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c8cebf" /><stop offset="1" stopColor="#8e9786" /></linearGradient>
      <pattern id="grain" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".65" fill="#263524" opacity=".22" /><circle cx="6" cy="6" r=".6" fill="white" opacity=".18" /></pattern>
    </defs>
    <ellipse cx="260" cy="405" rx="160" ry="23" fill="#0b1d13" opacity=".25" />
    <path d="M110 271 Q260 337 410 271 L410 349 Q260 435 110 349Z" fill="url(#wall)" />
    <ellipse cx="260" cy="271" rx="150" ry="60" fill="url(#top)" />
    <ellipse cx="260" cy="271" rx="116" ry="40" fill="#2d3b2b" />
    <path d="M144 271 Q260 312 376 271 L376 294 Q260 338 144 294Z" fill="#535f4d" />
    <path d="M110 271 Q260 337 410 271 L410 349 Q260 435 110 349Z" fill="url(#grain)" />
    <path d="M110 298 Q260 365 410 298M110 325 Q260 394 410 325" fill="none" stroke="#5d6956" strokeWidth="3" />
    <path d="M110 174 Q260 240 410 174 L410 238 Q260 315 110 238Z" fill="url(#wall)" />
    <ellipse cx="260" cy="174" rx="150" ry="60" fill="url(#top)" />
    <ellipse cx="260" cy="174" rx="115" ry="40" fill="#354431" />
    <path d="M145 174 Q260 213 375 174 L375 194 Q260 236 145 194Z" fill="#647059" />
    <path d="M110 174 Q260 240 410 174 L410 238 Q260 315 110 238Z" fill="url(#grain)" />
    <path d="M110 197 Q260 266 410 197M110 221 Q260 291 410 221" fill="none" stroke="#6b765f" strokeWidth="3" />
    <path d="M105 86 Q260 18 415 86 L415 110 Q260 187 105 110Z" fill="#525f49" />
    <ellipse cx="260" cy="86" rx="155" ry="61" fill="#9ba58d" />
    <ellipse cx="260" cy="85" rx="132" ry="48" fill="#263c2c" stroke="#bbc3ac" strokeWidth="3" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${150 + i * 22} ${65 + Math.abs(4 - i) * 5} l-22 33`} stroke="#637658" strokeWidth="6" />)}
    <ellipse cx="260" cy="85" rx="119" ry="39" fill="none" stroke="#172e20" strokeWidth="3" />
    <path d="M260 132V148M260 247V263" stroke="#f4c9a5" strokeDasharray="3 3" />
  </svg>
}

export default function App() {
  useEffect(() => { document.documentElement.lang = 'es'; document.title = 'Smartlock | Cámaras prefabricadas para redes conectadas' }, [])
  const [selected, setSelected] = useState(1)
  const [node, setNode] = useState('04')
  const [view, setView] = useState('Red')
  const [zoom, setZoom] = useState(1)
  const [contact, setContact] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const model = models[selected]
  function selectModel(i: number) { setSelected(i); setNode(points.find(p => p.model === i)!.id) }
  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 24)
      const available = document.documentElement.scrollHeight - window.innerHeight
      setProgress(available > 0 ? (window.scrollY / available) * 100 : 0)
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])
  return <div className="min-h-screen bg-[#faf7f2] text-[#302725]">
    <div className="fixed left-0 top-0 z-[60] h-[3px] bg-[#f4c9a5] transition-[width] duration-150" style={{ width: `${progress}%` }} />
    <header className={`sticky top-0 z-40 mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 transition-all duration-300 lg:px-16 ${scrolled ? 'border-b border-[#e4d7cf]/70 bg-[#faf7f2]/85 shadow-[0_12px_32px_rgba(48,39,37,.06)] backdrop-blur-xl' : 'bg-[#faf7f2]'}`}>
      <a href="#" aria-label="Smartlock · Inicio" className="flex items-center gap-2 text-[29px] font-extrabold tracking-[-1.5px]"><span className="inline-block h-7 w-7 rotate-[-30deg] rounded-[8px] border-[7px] border-[#811710]" />smartlock<span className="-ml-1 self-start pt-4 text-xs">®</span></a>
      <nav className="hidden items-center gap-9 text-sm font-medium md:flex"><a href="#systems" className="nav-link">Nuestros sistemas</a><a href="#network" className="nav-link">En la red</a><a href="#why" className="nav-link">Por qué Smartlock</a></nav>
      <button onClick={() => setContact(true)} className="button-lift flex min-h-11 items-center gap-7 rounded-full bg-[#811710] px-5 text-sm text-white shadow-[0_8px_24px_rgba(129,23,16,.18)]">Hablemos <Arrow /></button>
    </header>
    <main>
      <section className="relative mx-4 overflow-hidden rounded-2xl bg-[#811710] text-[#f5f6ec] lg:mx-8">
        <div className="pointer-events-none absolute inset-0 opacity-[.07]" style={{ backgroundImage: 'linear-gradient(#f4d8c4 1px, transparent 1px),linear-gradient(90deg,#f4d8c4 1px,transparent 1px)', backgroundSize: '56px 56px' }} />
        <div className="hero-glow pointer-events-none absolute -right-28 -top-32 h-[520px] w-[520px] rounded-full bg-[#d45b44]/30 blur-[90px]" />
        <div className="relative mx-auto grid max-w-[1320px] items-center gap-4 px-7 pb-8 pt-12 md:grid-cols-2 lg:px-12 lg:pt-16">
          <div className="z-10 pb-6">
            <p className="reveal-up mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[2px] text-[#f4c9a5]"><span className="status-pulse h-1.5 w-1.5 rounded-full bg-[#f4c9a5]" /> INGENIERÍA QUE CONECTA, BAJO TIERRA</p>
            <h1 className="reveal-up reveal-delay-1 max-w-xl text-5xl leading-[1.07] font-medium tracking-[-2.5px] lg:text-[70px]">Mejores redes.<br />Desde sus<br /><span className="text-[#f4c9a5]">cimientos.</span></h1>
            <p className="reveal-up reveal-delay-2 mt-6 max-w-[365px] text-[15px] leading-7 text-[#f1dcd5]">La alternativa prefabricada a los registros tradicionales. Cámaras modulares para proteger, conectar y ampliar tu red de telecomunicaciones.</p>
            <a href="#systems" className="button-lift reveal-up reveal-delay-3 mt-8 inline-flex min-h-12 items-center gap-12 rounded-full bg-[#f4c9a5] px-6 text-sm font-semibold text-[#59110c] shadow-[0_12px_28px_rgba(47,8,5,.18)]">Explora los sistemas <Arrow /></a>
          </div>
          <div className="relative flex min-h-[350px] items-center justify-center md:min-h-[465px]">
            <div className="absolute h-[340px] w-[340px] rounded-full border border-[#e3b6a0]/20 lg:h-[410px] lg:w-[410px]" />
            <div className="hero-product w-full"><Chamber /></div>
            <span className="absolute right-0 top-12 rounded-full border border-[#d9a894] px-3 py-2 font-mono text-xs text-[#f4e3dc]">DISEÑADO PARA CONECTAR</span>
            <div className="absolute bottom-7 left-0 flex items-center gap-3"><span className="h-px w-12 bg-[#f4c9a5]" /><div><p className="text-sm font-semibold">Cada conexión, mejor resuelta.</p><p className="mt-1 text-xs text-[#f1dcd5]">Modular. Resistente. Listo para instalar.</p></div></div>
          </div>
        </div>
        <div className="relative grid border-t border-white/15 text-sm sm:grid-cols-3">
          {['Fabricación de precisión', 'Montaje modular. Menor intervención.', '15 años de garantía del fabricante'].map((t, i) => <div key={t} className="flex items-center justify-center gap-3 border-white/15 px-5 py-5 sm:border-r"><span className="text-[#f4c9a5]">{['▧', '↗', '◎'][i]}</span>{t}</div>)}
        </div>
      </section>

      <section id="systems" className="mx-auto max-w-[1440px] scroll-mt-5 px-6 py-16 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[2px] text-[#811710]">LA FAMILIA SMARTLOCK</p><h2 className="text-3xl font-medium tracking-[-1px] md:text-[39px]">Una solución para cada conexión.</h2></div><p className="max-w-[355px] text-sm leading-6 text-[#70605a]">Desde la conexión local hasta la distribución de fibra.<br />Cinco familias. Una red preparada para crecer.</p></div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">{models.map((m, i) => <button key={m.name} onClick={() => selectModel(i)} aria-pressed={selected === i} className={`product-card group relative flex min-h-[210px] flex-col items-start justify-between overflow-hidden rounded-xl border p-5 text-left transition-all duration-300 ${selected === i ? 'border-[#811710] bg-[#f3e5dc] shadow-[0_18px_45px_rgba(83,34,28,.10)] ring-1 ring-[#811710]' : 'border-[#e4d7cf] bg-[#f5eee7] hover:border-[#c9aaa0] hover:bg-[#f3e5dc]'}`}>
          <div><p className="mb-2 text-xs text-[#70605a]">0{i + 1} / {m.label}</p><h3 className="text-xl font-semibold tracking-tight">{m.name}</h3><p className="mt-1 text-sm text-[#70605a]">Ø {m.size} mm</p></div>
          <img src={`${import.meta.env.BASE_URL}products/${m.image}.webp`} alt={m.name} className="mt-4 h-24 w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-2" onError={e => { e.currentTarget.style.display = 'none' }} />
          <span className={`absolute right-4 top-3 text-lg ${selected === i ? '' : 'text-[#82675e]'}`}>{selected === i ? '⊙' : '↗'}</span>
        </button>)}</div>
      </section>

      <section id="network" className="mx-auto max-w-[1440px] scroll-mt-6 px-6 pb-16 lg:px-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[2px] text-[#811710]">EXPLORA LA RED</p><h2 className="text-3xl font-medium tracking-[-1px] md:text-[39px]">Un barrio conectado empieza aquí.</h2></div><span className="flex items-center gap-2 rounded-full border border-[#e4d7cf] px-3 py-2 text-xs"><span className="h-1.5 w-1.5 rounded-full bg-[#811710]" /> Red ilustrativa</span></div>
        <div className="grid overflow-hidden rounded-2xl border border-[#e4d7cf] lg:grid-cols-[1fr_390px]">
          <div className="relative min-h-[450px] overflow-hidden bg-[#eee9e1]">
            <div className="absolute left-5 top-5 z-10 max-w-[180px]"><p className="text-sm font-semibold">Bienvenido a Los Olmos.</p><p className="mt-1 text-xs text-[#70605a]">8 puntos de acceso. Una red conectada.</p></div>
            <div className="absolute right-4 top-24 z-10 sm:top-5 flex rounded-lg border border-[#e4d7cf] bg-[#fffcf7] p-1">{['Red', 'Plano'].map(v => <button key={v} onClick={() => setView(v)} aria-pressed={view === v} className={`min-h-9 rounded-md px-3 text-xs ${view === v ? 'bg-[#811710] text-white' : ''}`}>{v}</button>)}</div>
            <svg viewBox="0 0 800 510" className="h-full min-h-[450px] w-full" aria-label="Red interactiva del barrio ficticio Los Olmos">
              <g transform={`translate(${400 - 400 * zoom} ${255 - 255 * zoom}) scale(${zoom})`}>
                <path d="M0 90H800M0 225H800M0 355H800M125 0V510M325 0V510M525 0V510M720 0V510" stroke="#dfd6cc" strokeWidth="2" fill="none" />
                <path d="M0 154H800M0 303H800M0 405H800M225 0V510M423 0V510M620 0V510" stroke="#fffcf7" strokeWidth="30" fill="none" />
                <path d="M0 154H800M0 303H800M0 405H800M225 0V510M423 0V510M620 0V510" stroke="#d7ccc1" strokeDasharray="3 6" fill="none" />
                {Array.from({ length: 32 }, (_, i) => { const x = 45 + (i % 8) * 98; const y = 58 + Math.floor(i / 8) * 108; return <g key={i} transform={`translate(${x} ${y})`}><rect width="43" height="28" rx="2" fill="#d8cfc3" stroke="#c3b7aa" /><path d="M-4 0L21-12 47 0" fill="#c9bbaa" /><rect x="7" y="9" width="9" height="10" fill="#f5ece0" /></g> })}
                {[ [90,250], [160,265], [550,90], [680,220], [60,460], [725,460], [340,350], [740,70] ].map(([x,y],i) => <g key={i}><circle cx={x} cy={y} r="15" fill="#d7d9c8" /><circle cx={x-4} cy={y-3} r="10" fill="#c2c9b0" /></g>)}
                <g fill="#786b60" fontSize="10" letterSpacing="2"><text x="290" y="135">AVENIDA LOS ARCES</text><text x="460" y="285">CALLE LOS OLMOS</text><text x="280" y="439">CALLE ROBLE</text><text transform="translate(648 250) rotate(-90)">PASEO DEL PARQUE</text></g>
                {view === 'Red' && <path d="M225 154H620V405H225V154M423 154V405M423 303H620" fill="none" stroke="#a4493d" strokeWidth="3" strokeDasharray="7 5" />}
                {points.map(p => <g key={p.id} role="button" tabIndex={0} aria-label={`Cámara ${p.id}, ${models[p.model].name}`} onClick={() => {setNode(p.id); setSelected(p.model)}} onKeyDown={e => {if (e.key === 'Enter' || e.key === ' ') {e.preventDefault(); setNode(p.id);setSelected(p.model)}}} className="cursor-pointer outline-offset-4">
                  <circle cx={p.x} cy={p.y} r="23" fill="transparent" />
                  {node === p.id && <circle className="map-pulse" cx={p.x} cy={p.y} r="21" fill="#f4c9a5" opacity=".65" />}
                  <circle cx={p.x} cy={p.y} r={node === p.id ? 11 : 8} fill={node === p.id ? '#811710' : '#fff9f3'} stroke="#811710" strokeWidth="3" />
                  <circle cx={p.x} cy={p.y} r="3" fill={node === p.id ? '#f4c9a5' : '#811710'} />
                  {node === p.id && <g><rect x={p.x-90} y={p.y-56} width="180" height="28" rx="5" fill="#811710" /><text x={p.x} y={p.y-38} textAnchor="middle" fill="white" fontSize="11">{models[p.model].name} · {p.id}</text></g>}
                </g>)}
              </g>
            </svg>
            <div className="absolute bottom-5 left-5 rounded-md bg-[#fffcf7]/95 px-3 py-2 text-xs text-[#70605a]"><span className="mr-2 text-[#811710]">●</span> Acceso Smartlock <span className="mx-2">┄</span> Red de servicios</div>
            <div className="absolute bottom-5 right-4 flex flex-col overflow-hidden rounded-lg border border-[#e4d7cf] bg-[#fffcf7]"><button aria-label="Acercar" onClick={() => setZoom(z => Math.min(1.6, z + .2))} className="h-11 w-11 border-b border-[#e4d7cf] text-xl">+</button><button aria-label="Alejar" onClick={() => setZoom(z => Math.max(1, z - .2))} className="h-11 w-11 text-xl">−</button></div>
          </div>
          <aside aria-live="polite" className="flex flex-col bg-[#fffaf5] p-6 lg:border-l lg:border-[#e4d7cf]">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-[#811710]"><span>Ficha del sistema</span><span className="rounded-full bg-[#f3e5dc] px-3 py-2">Punto {node}</span></div>
            <div className="mt-5 flex items-center gap-4"><img key={model.image} src={`${import.meta.env.BASE_URL}products/${model.image}.webp`} alt={model.name} className="model-enter h-28 w-24 shrink-0 rounded-lg object-contain mix-blend-multiply" onError={e => {e.currentTarget.style.display = 'none'}} /><div key={model.name} className="model-enter"><p className="text-xs font-semibold text-[#811710]">{model.code}</p><h3 className="mt-1 text-2xl font-semibold leading-tight tracking-tight">{model.name}</h3><p className="mt-2 text-sm text-[#70605a]">{model.label}</p></div></div>
            <p className="my-5 text-sm leading-6 text-[#70605a]">{model.use}</p>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[#e4d7cf] bg-[#e4d7cf]">{[['Apertura libre', `Ø ${model.size} mm`], ['Profundidad interior', model.depth], ['Peso ensamblado', model.mass], ['Garantía fabricante', '15 años']].map(([k,v]) => <div key={k} className="bg-[#faf7f2] p-3"><dt className="text-sm text-[#70605a]">{k}</dt><dd className="mt-1 text-sm font-semibold">{v}</dd></div>)}</dl>
            <dl className="mt-4 text-sm">{[['Norma de carga', model.load], ['Entradas de conductos', model.ports]].map(([k,v]) => <div key={k} className="border-b border-[#e4d7cf] py-3"><dt className="text-[#70605a]">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>)}</dl>
            <details className="mt-3 border-b border-[#e4d7cf] pb-3"><summary className="flex min-h-11 cursor-pointer items-center justify-between text-sm font-semibold">Materiales y seguridad <span>＋</span></summary><p className="mt-2 text-sm leading-6 text-[#70605a]">Poliéster reforzado con 30 % de fibra de vidrio (GRP/SMC), estabilizado UV. Clips ABS y componentes metálicos en acero inoxidable 304.</p><p className="mt-3 text-sm leading-6 text-[#70605a]">{model.security}</p></details>
            <details className="border-b border-[#e4d7cf] pb-3"><summary className="flex min-h-11 cursor-pointer items-center justify-between text-sm font-semibold">Configuración y accesorios <span>＋</span></summary><p className="mt-2 text-sm leading-6 text-[#70605a]">{model.extras}</p></details>
            <a href={`${import.meta.env.BASE_URL}catalogo-smartlock.pdf`} target="_blank" rel="noreferrer" className="mt-5 flex min-h-11 items-center justify-between text-sm font-semibold text-[#811710] underline underline-offset-4">Ver catálogo técnico (PDF) <Arrow /></a>
            <button onClick={() => setContact(true)} className="mt-3 flex min-h-12 items-center justify-between rounded-full bg-[#811710] px-5 text-sm text-white">Consultar este sistema <Arrow /></button>
            <p className="mt-3 text-sm leading-5 text-[#70605a]">Datos del catálogo facilitado. Medidas con ≈ convertidas de pulgadas. Validar configuración y norma aplicable al proyecto.</p>
          </aside>
        </div>
      </section>
      <section id="why" aria-labelledby="why-title" className="mx-auto max-w-[1440px] scroll-mt-24 px-6 pb-20 pt-4 lg:px-16">
        <div className="grid gap-8 border-t border-[#e4d7cf] pt-14 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <div><p className="mb-3 text-xs font-semibold uppercase tracking-[2px] text-[#811710]">Por qué Smartlock</p><h2 id="why-title" className="text-3xl font-medium tracking-[-1px] md:text-[39px] md:leading-[1.1]">Menos trabajo en obra.<br />Más confianza bajo tierra.</h2></div>
          <p className="max-w-[520px] text-sm leading-7 text-[#70605a] lg:justify-self-end">Frente a un registro tradicional de hormigón, una cámara Smartlock llega prefabricada, se monta a mano sobre los ductos existentes y queda protegida, controlada y lista para crecer con la red.</p>
        </div>

        <dl className="mt-10 grid grid-cols-2 overflow-hidden rounded-2xl bg-[#811710] text-white lg:grid-cols-4">{keyFigures.map((f, i) => <div key={f.label} className={`p-6 md:p-8 ${i % 2 ? 'border-l border-white/15' : ''} ${i > 1 ? 'border-t border-white/15 lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
          <dt className="sr-only">{f.label}</dt>
          <dd><span className="text-3xl font-medium tracking-[-1px] text-[#f4c9a5] md:text-[42px]">{f.value}</span>{f.unit && <span className="ml-1 text-lg text-[#f4c9a5]">{f.unit}</span>}<p className="mt-2 text-sm text-white/80">{f.label}</p></dd>
        </div>)}</dl>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{advantages.map((a, i) => <article key={a.title} className="group flex flex-col rounded-xl border border-[#e4d7cf] bg-[#f5eee7] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9aaa0] hover:bg-[#f3e5dc] hover:shadow-[0_18px_45px_rgba(83,34,28,.10)]">
          <p className="text-xs font-semibold text-[#811710]">{String(i + 1).padStart(2, '0')}</p>
          <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight">{a.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-6 text-[#70605a]">{a.text}</p>
          <ul className="mt-5 flex flex-wrap gap-2">{a.facts.map(f => <li key={f} className="rounded-full bg-[#faf7f2] px-3 py-1 text-xs font-medium text-[#302725]">{f}</li>)}</ul>
        </article>)}</div>

        <div className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-3"><h3 className="text-2xl font-medium tracking-tight">Características por modelo</h3><p className="text-sm text-[#70605a]">✓ de serie · Opcional · — no disponible</p></div>
          <div className="mt-5 overflow-x-auto rounded-xl border border-[#e4d7cf]">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead><tr className="bg-[#f3e5dc]"><th scope="col" className="p-4 font-semibold">Característica</th>{models.map(m => <th key={m.name} scope="col" className="p-4 text-center font-semibold">{m.name}</th>)}</tr></thead>
              <tbody>{featureRows.map(r => <tr key={r.label} className="border-t border-[#e4d7cf] bg-[#faf7f2] transition-colors hover:bg-[#f5eee7]"><th scope="row" className="p-4 font-medium">{r.label}</th>{r.values.map((v, i) => <td key={i} className="p-4 text-center"><FeatureCell value={v} /></td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-5 text-[#70605a]">Fuente: fichas técnicas Smartlock. La DUFDC-001 usa cerradura mecatrónica con Smartkey en lugar del cierre mecánico. Compact 600: TIER 22 según fecha de fabricación. Validar configuración y norma aplicable a cada proyecto.</p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[#e4d7cf] bg-[#f5eee7] p-6 md:p-8"><div><p className="text-lg font-semibold tracking-tight">Pensado para ingeniería. Diseñado para durar.</p><p className="mt-1 text-sm text-[#70605a]">Te ayudamos a elegir la cámara y la configuración adecuadas para tu red.</p></div><button onClick={() => setContact(true)} className="button-lift flex min-h-12 items-center gap-6 rounded-full bg-[#811710] px-6 text-sm text-white">Hablemos de tu proyecto <Arrow /></button></div>
      </section>
    </main>
    <footer className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-3 px-6 pb-8 text-xs text-[#70605a] lg:px-16"><span>© {new Date().getFullYear()} Smartlock. Infraestructura mejor conectada.</span><span>Fuente: catálogo Smartlock · Barrio e implantación ficticios</span></footer>
    {contact && <div className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#302725]/60 p-5 backdrop-blur-sm" onClick={() => setContact(false)}><div role="dialog" aria-modal="true" aria-labelledby="contact-title" onClick={e => e.stopPropagation()} onKeyDown={e => {if(e.key === 'Escape') setContact(false); if(e.key === 'Tab') {e.preventDefault(); (e.currentTarget.querySelector('button') as HTMLButtonElement)?.focus()}}} className="modal-card relative w-full max-w-md rounded-2xl bg-[#faf7f2] p-8 shadow-[0_30px_100px_rgba(24,10,8,.3)]"><button autoFocus aria-label="Cerrar ventana" onClick={() => setContact(false)} className="absolute right-3 top-3 h-11 w-11 text-2xl">×</button><p className="mb-4 text-xs tracking-widest">CONSTRUYAMOS MEJORES REDES</p><h2 id="contact-title" className="text-3xl tracking-tight">Tu próxima conexión.</h2><p className="mt-4 text-sm leading-7 text-[#70605a]">¿Te interesa {model.name}? Consulta el catálogo técnico o escribe al equipo de Smartlock para validar la configuración y las condiciones de tu proyecto.</p><a href="mailto:info@smartlock.net" className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-[#811710] underline">info@smartlock.net ↗</a><br /><button onClick={() => setContact(false)} className="button-lift mt-6 min-h-11 rounded-full bg-[#811710] px-6 text-sm text-white">Seguir explorando</button></div></div>}
  </div>
}

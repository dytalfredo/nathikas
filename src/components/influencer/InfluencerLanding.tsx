import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Menu,
    X,
    Play,
    ArrowUpRight,
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    ShoppingBag,
    MessageCircle,
    Volume2,
    VolumeX,
    Check,
    TrendingUp,
    Heart,
    Users,
    Film,
    MapPin,
    Globe,
    Send,
    Clock,
    Instagram,
    Phone,
    Mail,
} from 'lucide-react';

interface Props {
    data?: unknown;
}

const EASE_SOFT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SPRING_TACTILE = { type: 'spring' as const, stiffness: 120, damping: 20 };

const WHATSAPP_NUMBER = '584128919386';

const NAV_LINKS = [
    { label: 'Sobre mí', href: '#sobre-nathika' },
    { label: 'Métricas', href: '#metricas' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Reels', href: '#reels-carousel' },
    { label: 'Preguntas', href: '#faq' },
];

const HERO_QUICK_STATS = [
    { value: '+250K', label: 'Cuentas alcanzadas' },
    { value: '1.8M', label: 'Vistas en Reels' },
    { value: '65%', label: 'Comunidad Venezuela' },
];

const BIO_PILLARS = [
    {
        index: '01',
        label: 'Identidad',
        content: (
            <>
                Me llamo{' '}
                <span className="font-pastel-serif italic text-[#1D8E84] text-[1.18em] font-normal">
                    Nathalia,
                </span>{' '}
                aunque todos en comunidad me conocen como{' '}
                <span className="text-[#223045] font-semibold underline decoration-[#9CE1DA] decoration-[3px] underline-offset-4">
                    Nathika.
                </span>
            </>
        ),
    },
    {
        index: '02',
        label: 'Propósito',
        content: (
            <>
                Más allá de crear contenido,{' '}
                <span className="font-pastel-serif italic text-[#1D8E84] text-[1.18em] font-normal">
                    creo comunidades
                </span>{' '}
                que no se cierran a explorar de todo, porque conectan con cada historia real que les muestro.
            </>
        ),
    },
    {
        index: '03',
        label: 'Estilo de vida',
        content: (
            <>
                Hago{' '}
                <span className="text-[#223045] font-semibold">
                    lifestyle, sport y travelling,
                </span>{' '}
                pero me apasiona compartir un poco de todo con frescura, cercanía y estética cuidada.
            </>
        ),
    },
    {
        index: '04',
        label: 'Conexión real',
        content: (
            <>
                Mi audiencia{' '}
                <span className="font-pastel-serif italic text-[#1D8E84] text-[1.18em] font-normal">
                    confía
                </span>{' '}
                en lo que recomiendo porque vivimos las experiencias juntos, sin guiones acartonados.
            </>
        ),
    },
    {
        index: '05',
        label: 'Estrategia',
        content: (
            <>
                No aplico formatos repetidos: diseño{' '}
                <span className="text-[#223045] font-semibold underline decoration-[#9CE1DA] decoration-[3px] underline-offset-4">
                    estrategias personalizadas
                </span>{' '}
                para que tu marca no solo se vea, sino que impacte y conecte de verdad.
            </>
        ),
    },
];

const KPI_METRICS = [
    {
        id: 'reach',
        label: 'Cuentas alcanzadas',
        value: '+250K',
        sublabel: 'Alcance orgánico · 30 días',
        icon: TrendingUp,
    },
    {
        id: 'interactions',
        label: 'Interacciones',
        value: '32.4K',
        sublabel: 'Likes, comentarios y guardados',
        icon: Heart,
    },
    {
        id: 'followers',
        label: 'Seguidores netos',
        value: '+8,250',
        sublabel: 'Crecimiento mensual activo',
        icon: Users,
    },
    {
        id: 'reels',
        label: 'Reproducciones Reels',
        value: '1.8M',
        sublabel: 'Retención en formato vertical',
        icon: Film,
    },
];

const AGE_GROUPS = [
    { range: '18 – 24 años', pct: 52, width: '78%' },
    { range: '25 – 34 años', pct: 35, width: '54%' },
    { range: 'Otros rangos', pct: 13, width: '24%' },
];

const INTERNATIONAL_COUNTRIES = [
    { name: 'Colombia', tag: 'LATAM' },
    { name: 'Estados Unidos', tag: 'NORTEAMÉRICA' },
    { name: 'España', tag: 'EUROPA' },
];

const SERVICES_LIST = [
    {
        num: '01',
        title: 'Organizar estrategias',
        description:
            'Planificación personalizada desde cero para que tu marca conecte orgánicamente con millennials y Gen Z que viven la experiencia.',
    },
    {
        num: '02',
        title: 'Guionismo y Storytelling',
        description:
            'Ganchos reales y estructuras narrativas dinámicas que atrapan en los primeros segundos sin sonar a publicidad repetida.',
    },
    {
        num: '03',
        title: 'Dirección creativa',
        description:
            'Curaduría de locaciones, estética visual, iluminación, actitud y puesta en escena alineada con el ADN de tu marca.',
    },
    {
        num: '04',
        title: 'Edición y post producción',
        description:
            'Montaje vertical ágil, ritmo limpio, diseño sonoro envolvente y narrativa pensada para maximizar la retención.',
    },
    {
        num: '05',
        title: 'Análisis de métricas',
        description:
            'Resultados claros post-campaña para medir el alcance orgánico, las interacciones reales, la conversación y el retorno.',
    },
];

const SERVICE_OPTIONS = [
    {
        value: 'Campaña Completa 360°',
        label: 'Campaña Completa 360° (Todo incluido)',
        desc: 'Estrategia, guion, producción, edición y reporte de métricas',
        recommended: true,
    },
    {
        value: 'Organizar estrategias',
        label: 'Organizar estrategias',
        desc: 'Planificación creativa a medida para tu marca',
    },
    {
        value: 'Guionismo y Storytelling',
        label: 'Guionismo y Storytelling',
        desc: 'Ganchos reales y narrativa que atrapa en segundos',
    },
    {
        value: 'Dirección creativa',
        label: 'Dirección creativa',
        desc: 'Estética visual, locaciones y puesta en escena',
    },
    {
        value: 'Edición y post producción',
        label: 'Edición y post producción',
        desc: 'Edición vertical de alto impacto y retención',
    },
    {
        value: 'Análisis de métricas',
        label: 'Análisis de métricas',
        desc: 'Evaluación de rendimiento, alcance y conversión',
    },
];

const PORTFOLIO_REELS = [
    {
        id: '01',
        src: '/videos/videonati1.mp4',
        poster: '/probar/IMG_2869.jpg',
        category: 'Lifestyle & Vibe',
        title: 'Conexión sin filtros',
        meta: 'Reel editorial · 01',
    },
    {
        id: '02',
        src: '/videos/videonati2.mp4',
        poster: '/probar/IMG_4419.jpg',
        category: 'Sport & Agua',
        title: 'Comunidad en movimiento',
        meta: 'Storytelling · 02',
    },
    {
        id: '03',
        src: '/videos/videonati1.mp4#t=4',
        poster: '/probar/IMG_2702.jpg',
        category: 'Eventos & Marcas',
        title: 'Energía que contagia',
        meta: 'Formato vertical · 03',
    },
    {
        id: '04',
        src: '/videos/chamoybol.mp4',
        poster: '/probar/IMG_1307.jpg',
        category: 'Dirección Creativa',
        title: 'Sabor & autenticidad',
        meta: 'Campaña marca · 04',
    },
    {
        id: '05',
        src: '/videos/videonati2.mp4#t=3',
        poster: '/probar/IMG_4167.jpg',
        category: 'Travelling',
        title: 'Explorando el mundo',
        meta: 'On the road · 05',
    },
];

const INFLUENCER_FAQS = [
    {
        question: '¿Cómo es el proceso para trabajar juntos en una campaña?',
        answer:
            'Súper claro y organizado. Primero conversamos sobre los objetivos de tu marca. Con eso preparo una propuesta creativa a medida con guion y storytelling (sin formatos genéricos). Una vez aprobada, grabamos, editamos en alta calidad y publicamos midiendo el impacto real.',
    },
    {
        question: '¿Solo haces menciones o te encargas de toda la producción?',
        answer:
            'Me encargo del proceso 360° completo: estrategia creativa, guion con ganchos reales, dirección estética, grabación, edición vertical y cierre con reporte de métricas.',
    },
    {
        question: '¿En qué redes publicas y también creas contenido UGC?',
        answer:
            'Podemos activar la campaña directamente en mis canales principales (Instagram, TikTok, YouTube y Facebook) para llegar a mi comunidad, o producir piezas UGC exclusivas para que tu marca las utilice en sus redes y pauta publicitaria.',
    },
    {
        question: '¿Con qué tipo de marcas y sectores colaboras?',
        answer:
            'Colaboro con marcas de lifestyle, deporte, viajes, gastronomía, bienestar, moda, tecnología y experiencias. Si tu proyecto busca cercanía, estética limpia y conexión auténtica, hacemos un gran equipo.',
    },
    {
        question: '¿Cuánto tiempo toma tener lista una campaña?',
        answer:
            'Dependiendo de las locaciones y complejidad de producción, el tiempo promedio desde la aprobación del guion hasta la entrega final del video editado es de 4 a 7 días hábiles.',
    },
    {
        question: '¿Trabajas con marcas fuera de Venezuela?',
        answer:
            'Sí. El 65% de mi comunidad principal se concentra en Venezuela y cuento con un 35% de alcance internacional activo en Colombia, Estados Unidos y España, trabajando con marcas locales e internacionales.',
    },
];

/** Delicate minimalist hibiscus contour echoing the subtle botanical detail on Nathika's pastel aqua top */
const SubtleHibiscusContour = React.memo(function SubtleHibiscusContour({
    className = '',
}: {
    className?: string;
}) {
    return (
        <svg
            viewBox="0 0 220 220"
            fill="none"
            aria-hidden="true"
            className={`pointer-events-none select-none ${className}`}
        >
            <g stroke="#1D8E84" strokeWidth="1.2" strokeOpacity="0.22">
                <path d="M110 110 C92 78, 102 36, 126 34 C150 32, 152 72, 110 110 Z" />
                <path d="M110 110 C142 94, 184 106, 184 130 C184 154, 144 152, 110 110 Z" />
                <path d="M110 110 C126 144, 114 186, 90 186 C66 186, 68 146, 110 110 Z" />
                <path d="M110 110 C76 124, 36 112, 36 88 C36 64, 76 66, 110 110 Z" />
                <path d="M110 110 C78 86, 60 50, 78 36 C96 22, 116 62, 110 110 Z" />
                <path d="M110 110 C124 88, 140 74, 156 58" strokeDasharray="3 4" />
                <circle cx="159" cy="55" r="3" />
                <circle cx="110" cy="110" r="5" fill="#B8ECE7" fillOpacity="0.45" />
            </g>
        </svg>
    );
});

/** Airy editorial photo interlude placed cleanly between sections */
const SectionPhotoBreak = React.memo(function SectionPhotoBreak({
    src,
    alt,
    objectPosition = 'object-center',
    bgClass = 'bg-linear-to-b from-[#FAFDFC] via-[#EDF9F7] to-[#EAF8F6]',
}: {
    src: string;
    alt: string;
    objectPosition?: string;
    bgClass?: string;
}) {
    return (
        <div className={`w-full py-10 sm:py-14 lg:py-16 ${bgClass}`}>
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
                <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.75, ease: EASE_SOFT }}
                    className="relative max-w-[920px] mx-auto"
                >
                    <div
                        aria-hidden="true"
                        className="absolute -inset-2.5 sm:-inset-4 rounded-[2.4rem] sm:rounded-[2.8rem] bg-linear-to-br from-[#C8F2ED]/85 via-[#DFF7F5]/80 to-[#D6EFFA]/85 border border-white/80 -z-10"
                    />
                    <div className="rounded-[2rem] sm:rounded-[2.35rem] bg-white p-2.5 sm:p-3 shadow-[0_24px_60px_-26px_rgba(29,142,132,0.28)] border border-white">
                        <div className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/10] rounded-[1.55rem] sm:rounded-[1.85rem] overflow-hidden bg-[#DCF4F1]">
                            <img
                                src={src}
                                alt={alt}
                                loading="lazy"
                                className={`w-full h-full object-cover ${objectPosition}`}
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
});

export default function InfluencerLanding(_props: Props) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [unmutedVideoIdx, setUnmutedVideoIdx] = useState<number | null>(null);
    const [brandName, setBrandName] = useState('');
    const [contactPhone, setContactPhone] = useState('');
    const [contactEmail, setContactEmail] = useState('');
    const [selectedService, setSelectedService] = useState('Campaña Completa 360°');
    const [serviceDropdownOpen, setServiceDropdownOpen] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);
    const [submittedSuccess, setSubmittedSuccess] = useState(false);
    const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

    const selectorRef = useRef<HTMLDivElement>(null);
    const reelsScrollerRef = useRef<HTMLDivElement>(null);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (selectorRef.current && !selectorRef.current.contains(event.target as Node)) {
                setServiceDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleOutsideClick);
        return () => document.removeEventListener('mousedown', handleOutsideClick);
    }, []);

    useEffect(() => {
        videoRefs.current.forEach((video, idx) => {
            if (!video) return;
            video.muted = unmutedVideoIdx !== idx;
            if (unmutedVideoIdx === idx) {
                video.play().catch(() => undefined);
            }
        });
    }, [unmutedVideoIdx]);

    const scrollReels = (direction: 'prev' | 'next') => {
        const el = reelsScrollerRef.current;
        if (!el) return;
        const delta = Math.max(280, Math.round(el.clientWidth * 0.72));
        el.scrollBy({
            left: direction === 'next' ? delta : -delta,
            behavior: 'smooth',
        });
    };

    const jumpToQuoteWithService = (serviceName: string) => {
        setSelectedService(serviceName);
        setFormError(null);
        setSubmittedSuccess(false);
        const target = document.getElementById('cotizar');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const openWhatsAppDirect = (customService?: string) => {
        const srv = customService || selectedService;
        const lines = [
            'Hola Nathika, vi tu Media Kit y quiero cotizar una campaña contigo.',
            '',
            `*Marca / Proyecto:* ${brandName.trim() || 'Por definir'}`,
            contactPhone.trim() ? `*Teléfono:* ${contactPhone.trim()}` : null,
            contactEmail.trim() ? `*Correo:* ${contactEmail.trim()}` : null,
            `*Servicio de interés:* ${srv}`,
            '',
            'Cuéntame cómo podemos empezar.',
        ].filter((line): line is string => line !== null);

        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`,
            '_blank',
            'noopener,noreferrer'
        );
    };

    const handleQuoteSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!brandName.trim()) {
            setFormError('Indica el nombre de tu marca o proyecto para preparar tu cotización.');
            setSubmittedSuccess(false);
            return;
        }
        setFormError(null);
        setSubmittedSuccess(true);
        openWhatsAppDirect(selectedService);
    };

    return (
        <div className="min-h-[100dvh] bg-[#F4FBFA] text-[#223045] font-pastel-sans antialiased overflow-x-clip selection:bg-[#BCECE7] selection:text-[#1D3549]">
            {/* =================================================================
                FLOATING TRANSLUCENT HEADER
               ================================================================= */}
            <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#F4FBFA]/82 border-b border-[#223045]/7">
                <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4">
                    {/* Brand Wordmark */}
                    <a
                        href="#hero"
                        className="flex items-center gap-2.5 group focus:outline-none"
                    >
                        <span className="w-8 h-8 rounded-full bg-linear-to-br from-[#B8ECE7] via-[#8ADFD8] to-[#74CBE6] border border-white shadow-[0_4px_14px_rgba(29,142,132,0.2)] flex items-center justify-center">
                            <span className="w-2.5 h-2.5 rounded-full bg-white/95" />
                        </span>
                        <span className="font-pastel-serif text-[1.75rem] leading-none tracking-tight text-[#223045]">
                            Nathika<span className="text-[#1D8E84]">.</span>
                        </span>
                    </a>

                    {/* Desktop Links */}
                    <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-[15px] font-medium text-[#52647A] hover:text-[#1D8E84] transition-colors"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Desktop Right Actions */}
                    <div className="hidden md:flex items-center gap-3">
                        <a
                            href="/tienda"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium text-[#4A5D75] hover:text-[#223045] hover:bg-[#E3F5F3] transition-colors"
                        >
                            <ShoppingBag size={15} strokeWidth={1.7} />
                            <span>Tienda</span>
                        </a>
                        <a
                            href="#cotizar"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D8E84] hover:bg-[#17776E] text-white text-[15px] font-medium shadow-[0_10px_24px_-10px_rgba(29,142,132,0.55)] transition-all active:scale-[0.98]"
                        >
                            <span>Cotizar campaña</span>
                            <ArrowUpRight size={16} strokeWidth={1.8} />
                        </a>
                    </div>

                    {/* Mobile Menu Trigger */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
                        className="md:hidden w-10 h-10 rounded-full bg-white/90 border border-[#223045]/10 text-[#223045] flex items-center justify-center shadow-xs active:scale-[0.96] transition-transform cursor-pointer"
                    >
                        {menuOpen ? <X size={19} strokeWidth={1.75} /> : <Menu size={19} strokeWidth={1.75} />}
                    </button>
                </div>

                {/* Mobile Drawer */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: EASE_SOFT }}
                            className="md:hidden overflow-hidden border-t border-[#223045]/8 bg-[#F4FBFA]/98 backdrop-blur-xl"
                        >
                            <div className="px-5 py-6 flex flex-col gap-1">
                                {NAV_LINKS.map((link) => (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="py-3 text-base font-medium text-[#223045] hover:text-[#1D8E84] border-b border-[#223045]/6 transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                ))}

                                <div className="pt-5 flex flex-col gap-3">
                                    <a
                                        href="#cotizar"
                                        onClick={() => setMenuOpen(false)}
                                        className="w-full py-3.5 px-5 rounded-full bg-[#1D8E84] text-white text-base font-medium text-center flex items-center justify-center gap-2"
                                    >
                                        <span>Cotizar campaña</span>
                                        <ArrowUpRight size={16} strokeWidth={1.8} />
                                    </a>
                                    <a
                                        href="/tienda"
                                        className="w-full py-3.5 px-5 rounded-full bg-white border border-[#223045]/10 text-[#223045] text-base font-medium text-center flex items-center justify-center gap-2"
                                    >
                                        <ShoppingBag size={16} strokeWidth={1.7} />
                                        <span>Ir a la tienda de gomitas</span>
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* =================================================================
                SECTION 1: ASYMMETRIC SOFT PASTEL HERO
               ================================================================= */}
            <section
                id="hero"
                className="relative w-full min-h-[calc(100dvh-72px)] flex items-center py-12 sm:py-16 lg:py-20 overflow-hidden"
            >
                {/* Soft pastel aqua & coastal sky ambient washes (inspired directly by Nathika's rashguard) */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                    <div className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-[#B9EEE8]/55 blur-[100px]" />
                    <div className="absolute top-1/3 right-[-120px] w-[520px] h-[520px] rounded-full bg-[#BCE7F7]/48 blur-[110px]" />
                    <div className="absolute -bottom-32 left-1/3 w-[440px] h-[440px] rounded-full bg-[#DCF6F2]/70 blur-[95px]" />
                </div>

                <SubtleHibiscusContour className="hidden lg:block absolute -right-12 top-6 w-64 h-64 opacity-70" />

                <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                        {/* Left Column (Asymmetric Editorial Content) */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease: EASE_SOFT }}
                            className="lg:col-span-6 flex flex-col items-start text-left"
                        >
                            <h1 className="text-[3.25rem] sm:text-[4rem] xl:text-[4.75rem] font-medium text-[#223045] leading-[1.02] tracking-[-0.03em] mb-6">
                                Soy Nathika,{' '}
                                <span className="font-pastel-serif italic font-normal text-[#1D8E84] text-[1.12em] block sm:inline">
                                    creadora de comunidades.
                                </span>
                            </h1>

                            <p className="text-lg sm:text-xl text-[#52647A] leading-relaxed max-w-[52ch] mb-9">
                                Contenido fresco de lifestyle, deporte y viajes, con estrategias diseñadas a medida para marcas que buscan conectar de forma orgánica con una audiencia real en Venezuela y Latinoamérica.
                            </p>

                            {/* Primary & Secondary Actions */}
                            <div className="flex flex-wrap items-center gap-3.5 mb-12 w-full sm:w-auto">
                                <a
                                    href="#cotizar"
                                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#1D8E84] hover:bg-[#17776E] text-white text-base font-medium shadow-[0_14px_30px_-12px_rgba(29,142,132,0.55)] transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                                >
                                    <span>Cotizar presupuesto</span>
                                    <ArrowRight size={17} strokeWidth={1.8} />
                                </a>

                                <a
                                    href="#reels-carousel"
                                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white/90 hover:bg-white text-[#223045] border border-[#223045]/12 text-base font-medium shadow-[0_10px_24px_-16px_rgba(34,48,69,0.2)] transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                                >
                                    <Play size={15} strokeWidth={1.8} className="text-[#1D8E84] fill-[#1D8E84]/15" />
                                    <span>Ver Reels</span>
                                </a>
                            </div>

                            {/* Clean Hairline Quick Metrics Row */}
                            <div className="w-full max-w-lg pt-7 border-t border-[#223045]/10 grid grid-cols-3 gap-4 sm:gap-8">
                                {HERO_QUICK_STATS.map((stat) => (
                                    <div key={stat.label}>
                                        <p className="text-2xl sm:text-[2rem] font-semibold text-[#223045] tracking-tight tabular-nums leading-none">
                                            {stat.value}
                                        </p>
                                        <p className="mt-2 text-sm text-[#5B6E84] leading-snug">
                                            {stat.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right Column (Airy Pastel Editorial Photo Composition) */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.85, delay: 0.12, ease: EASE_SOFT }}
                            className="lg:col-span-6 relative"
                        >
                            <div className="relative max-w-[540px] mx-auto lg:ml-auto lg:mr-0">
                                {/* Soft pastel mint-aqua backdrop card echoing Nathika's rashguard */}
                                <div
                                    aria-hidden="true"
                                    className="absolute -inset-3 sm:-inset-5 rounded-[2.6rem] bg-linear-to-br from-[#C8F2ED] via-[#DFF7F5] to-[#D6EFFA] border border-white/80 -z-10"
                                />

                                {/* Main Editorial Portrait Frame */}
                                <div className="relative rounded-[2.1rem] overflow-hidden bg-white p-2.5 sm:p-3 shadow-[0_24px_60px_-24px_rgba(29,142,132,0.28)] border border-white">
                                    <div className="relative aspect-[4/5] rounded-[1.6rem] overflow-hidden bg-[#DCF4F1]">
                                        <img
                                            src="/probar/IMG_2869.jpg"
                                            alt="Nathika sonriendo frente al mar turquesa bajo cielo despejado"
                                            className="w-full h-full object-cover object-[50%_58%]"
                                        />
                                    </div>
                                </div>

                                {/* Secondary Floating Soft Inset Card (Desktop & Tablet) */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.94 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.75, delay: 0.28, ease: EASE_SOFT }}
                                    className="hidden sm:block absolute -left-8 xl:-left-12 bottom-10 w-36 xl:w-44 rounded-[1.45rem] bg-white p-2 shadow-[0_22px_45px_-16px_rgba(34,48,69,0.22)] border border-white"
                                >
                                    <div className="aspect-[3/4] rounded-[1.05rem] overflow-hidden bg-[#DCF4F1]">
                                        <img
                                            src="/probar/IMG_1307.jpg"
                                            alt="Nathika en retrato lifestyle casual"
                                            className="w-full h-full object-cover object-[42%_30%]"
                                        />
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* =================================================================
                SECTION 2: SOBRE MÍ — JUSTO DEBAJO DEL HERO
               ================================================================= */}
            <section id="sobre-nathika" className="relative py-16 sm:py-24 lg:py-28 bg-[#FAFDFC] border-t border-[#223045]/6">
                <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                        {/* Primary Column (FIRST on mobile & desktop, right beneath the Hero): Clean Editorial Narrative */}
                        <div className="lg:col-span-7">
                            <motion.div
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.65, ease: EASE_SOFT }}
                                className="mb-8 sm:mb-10"
                            >
                                <h2 className="text-[2.6rem] sm:text-5xl lg:text-[3.5rem] font-medium text-[#223045] tracking-[-0.025em] leading-[1.06]">
                                    Hola, soy{' '}
                                    <span className="font-pastel-serif italic font-normal text-[#1D8E84] text-[1.12em]">
                                        Nathika
                                    </span>
                                </h2>
                            </motion.div>

                            <div className="divide-y divide-[#223045]/10">
                                {BIO_PILLARS.map((item, index) => (
                                    <motion.div
                                        key={item.index}
                                        initial={{ opacity: 0, y: 16 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.3 }}
                                        transition={{
                                            duration: 0.6,
                                            delay: index * 0.06,
                                            ease: EASE_SOFT,
                                        }}
                                        className="py-5 sm:py-6"
                                    >
                                        <p className="text-xl sm:text-[1.45rem] text-[#394A60] leading-[1.42] font-normal">
                                            {item.content}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="mt-9 flex items-center justify-between flex-wrap gap-4 pt-2">
                                <p className="font-pastel-serif italic text-3xl text-[#1D8E84]">
                                    — Nathalia &ldquo;Nathika&rdquo;
                                </p>
                                <a
                                    href="#metricas"
                                    className="inline-flex items-center gap-2 text-base font-medium text-[#223045] hover:text-[#1D8E84] transition-colors"
                                >
                                    <span>Explorar métricas y audiencia</span>
                                    <ArrowRight size={16} strokeWidth={1.75} />
                                </a>
                            </div>
                        </div>

                        {/* Secondary Column: Official Social Channels + Desktop Editorial Accent */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.7, ease: EASE_SOFT }}
                            className="lg:col-span-5 lg:sticky lg:top-28 space-y-6"
                        >
                            {/* Desktop Portrait Accent */}
                            <div className="hidden lg:block rounded-[1.85rem] overflow-hidden bg-white p-2.5 shadow-[0_20px_48px_-24px_rgba(29,142,132,0.24)] border border-[#223045]/6">
                                <div className="aspect-[4/4.6] rounded-[1.4rem] overflow-hidden bg-[#DCF4F1]">
                                    <img
                                        src="/probar/IMG_2694.jpg"
                                        alt="Nathika haciendo un corazón en evento de creadores"
                                        loading="lazy"
                                        className="w-full h-full object-cover object-[50%_52%]"
                                    />
                                </div>
                            </div>

                            {/* Clean Social Presence Strip */}
                            <div className="pastel-surface-card rounded-[1.5rem] p-5 sm:p-6">
                                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#5B6E84] mb-4">
                                    Canales oficiales
                                </p>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        {
                                            name: 'Instagram',
                                            sub: 'Comunidad',
                                            href: 'https://instagram.com/nathikas.ve',
                                        },
                                        {
                                            name: 'TikTok',
                                            sub: 'Alcance viral',
                                            href: 'https://tiktok.com/@nathikas.ve',
                                        },
                                        {
                                            name: 'YouTube',
                                            sub: 'Vlogs',
                                            href: 'https://tiktok.com/@nathikas.ve',
                                        },
                                        {
                                            name: 'Facebook',
                                            sub: 'Difusión',
                                            href: 'https://instagram.com/nathikas.ve',
                                        },
                                    ].map((social) => (
                                        <a
                                            key={social.name}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group rounded-xl px-3.5 py-3 bg-[#F4FBFA] hover:bg-[#DCF4F1] border border-[#223045]/6 transition-colors"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm font-semibold text-[#223045] group-hover:text-[#1D8E84] transition-colors">
                                                    {social.name}
                                                </span>
                                                <ArrowUpRight
                                                    size={14}
                                                    className="text-[#778A9E] group-hover:text-[#1D8E84] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                />
                                            </div>
                                            <span className="block text-sm text-[#5E7287] mt-0.5">
                                                {social.sub}
                                            </span>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FOTO ENTRE SECCIONES: SOBRE MÍ -> MÉTRICAS */}
            <SectionPhotoBreak
                src="/probar/IMG_4419.jpg"
                alt="Nathika remando en paddleboard sobre el mar turquesa"
                objectPosition="object-[50%_50%]"
                bgClass="bg-linear-to-b from-[#FAFDFC] via-[#EFFAF8] to-[#EAF8F6]"
            />

            {/* =================================================================
                SECTION 3: MÉTRICAS & AUDIENCIA — PASTEL BENTO STUDIO
               ================================================================= */}
            <section
                id="metricas"
                className="relative py-16 sm:py-24 lg:py-28 bg-linear-to-b from-[#EAF8F6] via-[#EFFAF9] to-[#F4FBFA]"
            >
                <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
                    {/* Section Header */}
                    <div className="mb-10 sm:mb-14">
                        <h2 className="text-[2.6rem] sm:text-5xl lg:text-[3.5rem] font-medium text-[#223045] tracking-[-0.025em] leading-[1.05]">
                            Impacto medible en los{' '}
                            <span className="font-pastel-serif italic font-normal text-[#1D8E84] text-[1.12em]">
                                últimos 30 días
                            </span>
                        </h2>
                    </div>

                    {/* Top KPI Grid (4 Clean Pastel Studio Tiles) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
                        {KPI_METRICS.map((metric, idx) => {
                            const Icon = metric.icon;
                            return (
                                <motion.div
                                    key={metric.id}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.25 }}
                                    transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_SOFT }}
                                    className="pastel-surface-card rounded-[1.75rem] p-6 sm:p-7 flex flex-col justify-between min-h-[188px] hover:-translate-y-1 transition-transform duration-300"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-sm font-medium uppercase tracking-[0.08em] text-[#4C6076]">
                                            {metric.label}
                                        </span>
                                        <span className="w-9 h-9 rounded-xl bg-[#E2F6F4] text-[#1D8E84] flex items-center justify-center shrink-0">
                                            <Icon size={18} strokeWidth={1.7} />
                                        </span>
                                    </div>

                                    <div className="mt-6">
                                        <p className="text-4xl sm:text-[2.75rem] font-semibold text-[#223045] tracking-tight tabular-nums leading-none">
                                            {metric.value}
                                        </p>
                                        <p className="mt-2.5 text-sm text-[#5E7287]">
                                            {metric.sublabel}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Bottom Asymmetric Bento: Demographics (7 cols) + Geography (5 cols) */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                        {/* Demographics Bento Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.65, ease: EASE_SOFT }}
                            className="lg:col-span-7 pastel-surface-card rounded-[2rem] p-7 sm:p-9 flex flex-col justify-between gap-8"
                        >
                            <div className="flex items-center justify-between gap-4">
                                <h3 className="text-[1.65rem] sm:text-[1.85rem] font-medium text-[#223045] tracking-tight leading-tight">
                                    Quién conforma la comunidad
                                </h3>
                                <span className="hidden sm:inline-block text-sm font-medium text-[#1B766E]">
                                    87% entre 18 y 34 años
                                </span>
                            </div>

                            {/* Age Bars */}
                            <div className="space-y-4">
                                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#5B6E84]">
                                    Distribución por edad
                                </p>
                                <div className="space-y-3.5">
                                    {AGE_GROUPS.map((group, idx) => (
                                        <div key={group.range} className="space-y-1.5">
                                            <div className="flex items-center justify-between text-base">
                                                <span className="font-medium text-[#34465C]">
                                                    {group.range}
                                                </span>
                                                <span className="font-semibold text-[#223045] tabular-nums">
                                                    {group.pct}%
                                                </span>
                                            </div>
                                            <div className="w-full h-3.5 rounded-full bg-[#E6F4F3] overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: group.width }}
                                                    viewport={{ once: true }}
                                                    transition={{
                                                        duration: 0.85,
                                                        delay: idx * 0.1,
                                                        ease: EASE_SOFT,
                                                    }}
                                                    className={`h-full rounded-full ${idx === 0
                                                            ? 'bg-linear-to-r from-[#1D8E84] to-[#3BB6D4]'
                                                            : idx === 1
                                                                ? 'bg-linear-to-r from-[#5ECAC0] to-[#7CCCE8]'
                                                                : 'bg-[#B6E6E1]'
                                                        }`}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Gender Balance Bar */}
                            <div className="pt-5 border-t border-[#223045]/8 space-y-3">
                                <div className="flex items-center justify-between text-sm font-semibold uppercase tracking-[0.12em] text-[#5B6E84]">
                                    <span>Balance de género</span>
                                    <span className="text-[#223045] normal-case font-medium text-base">
                                        65% Mujeres · 35% Hombres
                                    </span>
                                </div>
                                <div className="flex h-3.5 w-full rounded-full overflow-hidden gap-1">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '65%' }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.85, ease: EASE_SOFT }}
                                        className="h-full rounded-l-full bg-[#1D8E84]"
                                    />
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '35%' }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.85, delay: 0.1, ease: EASE_SOFT }}
                                        className="h-full rounded-r-full bg-[#87D1E8]"
                                    />
                                </div>
                                <div className="flex items-center gap-6 text-sm text-[#4F6278]">
                                    <span className="inline-flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-full bg-[#1D8E84]" />
                                        Mujeres (65%)
                                    </span>
                                    <span className="inline-flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-full bg-[#87D1E8]" />
                                        Hombres (35%)
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Geographic Reach Bento Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.65, delay: 0.08, ease: EASE_SOFT }}
                            className="lg:col-span-5 pastel-aqua-card rounded-[2rem] p-7 sm:p-9 flex flex-col justify-between gap-6"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <h3 className="text-[1.65rem] sm:text-[1.85rem] font-medium text-[#223045] tracking-tight leading-tight">
                                    Presencia local e internacional
                                </h3>
                                <Globe size={20} className="text-[#1D8E84] shrink-0" strokeWidth={1.7} />
                            </div>

                            {/* Soft Stylized Venezuela Highlight */}
                            <div className="rounded-[1.5rem] bg-white/80 backdrop-blur-md p-5 border border-white/90 flex items-center justify-between gap-4">
                                <div>
                                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1D8E84]">
                                        <MapPin size={13} strokeWidth={2} />
                                        Comunidad principal
                                    </span>
                                    <p className="text-2xl font-semibold text-[#223045] mt-1 tracking-tight">
                                        Venezuela
                                    </p>
                                    <p className="text-base font-semibold text-[#1D8E84] tabular-nums mt-0.5">
                                        65% de la audiencia
                                    </p>
                                </div>

                                <img
                                    src="/influencer/venezuela-pastel.svg"
                                    alt="Mapa de Venezuela"
                                    loading="lazy"
                                    className="w-32 sm:w-36 h-auto shrink-0"
                                />
                            </div>

                            {/* International Split */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between text-sm font-semibold uppercase tracking-[0.12em] text-[#285B59]">
                                    <span>Alcance internacional</span>
                                    <span className="tabular-nums">35%</span>
                                </div>

                                <div className="space-y-2.5">
                                    {INTERNATIONAL_COUNTRIES.map((country) => (
                                        <div
                                            key={country.name}
                                            className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/75 border border-white/90"
                                        >
                                            <span className="text-base font-medium text-[#223045]">
                                                {country.name}
                                            </span>
                                            <span className="text-xs font-semibold tracking-[0.12em] text-[#1D8E84] uppercase">
                                                {country.tag}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FOTO ENTRE SECCIONES: MÉTRICAS -> SERVICIOS */}
            <SectionPhotoBreak
                src="/probar/IMG_2957.jpg"
                alt="Nathika sonriendo frente al espejo en marco aqua pastel"
                objectPosition="object-[50%_46%]"
                bgClass="bg-linear-to-b from-[#F4FBFA] via-[#F7FCFB] to-[#FAFDFC]"
            />

            {/* =================================================================
                SECTION 4: SERVICIOS 360° — 2-COLUMN EDITORIAL CAPABILITIES
               ================================================================= */}
            <section
                id="servicios"
                className="relative py-16 sm:py-24 lg:py-28 bg-[#FAFDFC]"
            >
                <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
                    {/* Header */}
                    <div className="max-w-2xl mb-12 sm:mb-16">
                        <h2 className="text-[2.6rem] sm:text-5xl lg:text-[3.5rem] font-medium text-[#223045] tracking-[-0.025em] leading-[1.05]">
                            Relájate tú, que yo{' '}
                            <span className="font-pastel-serif italic font-normal text-[#1D8E84] text-[1.12em]">
                                me encargo de todo.
                            </span>
                        </h2>
                        <p className="mt-4 text-base sm:text-lg text-[#52647A] leading-relaxed">
                            Puedes contratar un servicio puntual o delegar la campaña completa de principio a fin.
                        </p>
                    </div>

                    {/* 2-Column Clean Pastel Grid (3 rows x 2 cols) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
                        {SERVICES_LIST.map((service, idx) => (
                            <motion.div
                                key={service.num}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.55, delay: idx * 0.05, ease: EASE_SOFT }}
                                className="group pastel-surface-card rounded-[1.85rem] p-7 sm:p-9 flex flex-col justify-between gap-6 hover:border-[#1D8E84]/30 transition-all duration-300"
                            >
                                <div>
                                    <div className="flex items-start justify-between gap-4 mb-3">
                                        <h3 className="text-[1.6rem] sm:text-[1.75rem] font-medium text-[#223045] tracking-tight leading-snug">
                                            {service.title}
                                        </h3>
                                        <button
                                            type="button"
                                            onClick={() => jumpToQuoteWithService(service.title)}
                                            aria-label={`Cotizar ${service.title}`}
                                            className="w-9 h-9 rounded-full bg-[#E6F6F4] text-[#1D8E84] group-hover:bg-[#1D8E84] group-hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                                        >
                                            <ArrowUpRight size={17} strokeWidth={1.8} />
                                        </button>
                                    </div>
                                    <p className="text-base text-[#52647A] leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}

                        {/* 6th Featured Card: Full 360° Campaign in Signature Buzo Mint-Aqua */}
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.55, delay: 0.25, ease: EASE_SOFT }}
                            className="pastel-aqua-card rounded-[1.85rem] p-7 sm:p-9 flex flex-col justify-between gap-7"
                        >
                            <div>
                                <h3 className="text-[1.75rem] sm:text-[1.95rem] font-medium text-[#223045] tracking-tight leading-snug mb-3">
                                    Campaña Completa{' '}
                                    <span className="font-pastel-serif italic font-normal text-[#15756D]">
                                        todo en un lugar
                                    </span>
                                </h3>
                                <p className="text-base text-[#335157] leading-relaxed">
                                    Integra estrategia, guionismo, dirección creativa, grabación, edición vertical y reporte final de métricas en un solo flujo ágil.
                                </p>
                            </div>

                            <div>
                                <button
                                    type="button"
                                    onClick={() => jumpToQuoteWithService('Campaña Completa 360°')}
                                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#1D8E84] hover:bg-[#17776E] text-white text-base font-medium shadow-[0_12px_26px_-10px_rgba(29,142,132,0.5)] transition-all active:scale-[0.98] cursor-pointer"
                                >
                                    <span>Cotizar campaña 360°</span>
                                    <ArrowRight size={16} strokeWidth={1.8} />
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FOTO ENTRE SECCIONES: SERVICIOS -> REELS */}
            <SectionPhotoBreak
                src="/probar/IMG_2702.jpg"
                alt="Nathika como creadora invitada en evento CreaHub"
                objectPosition="object-[50%_58%]"
                bgClass="bg-linear-to-b from-[#FAFDFC] via-[#F4FBFA] to-[#F2FBFA]"
            />

            {/* =================================================================
                SECTION 5: REELS PORTFOLIO + SOFT PASTEL QUOTE FORM
               ================================================================= */}
            <section
                id="reels-carousel"
                className="relative py-16 sm:py-24 lg:py-28 bg-linear-to-b from-[#F2FBFA] via-[#E9F7F6] to-[#F4FBFA]"
            >
                <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
                    {/* Reels Header + Scroll Controls */}
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
                        <div>
                            <h2 className="text-[2.6rem] sm:text-5xl lg:text-[3.5rem] font-medium text-[#223045] tracking-[-0.025em] leading-[1.05]">
                                Reels &amp;{' '}
                                <span className="font-pastel-serif italic font-normal text-[#1D8E84] text-[1.12em]">
                                    narrativa visual
                                </span>
                            </h2>
                            <p className="mt-3 text-base sm:text-lg text-[#52647A]">
                                Toca cualquier video para activar o silenciar el audio y desliza para explorar.
                            </p>
                        </div>

                        <div className="flex items-center gap-2.5">
                            <button
                                type="button"
                                onClick={() => scrollReels('prev')}
                                aria-label="Reel anterior"
                                className="w-11 h-11 rounded-full bg-white border border-[#223045]/10 text-[#223045] hover:border-[#1D8E84] hover:text-[#1D8E84] flex items-center justify-center transition-colors shadow-xs active:scale-[0.96] cursor-pointer"
                            >
                                <ChevronLeft size={19} strokeWidth={1.75} />
                            </button>
                            <button
                                type="button"
                                onClick={() => scrollReels('next')}
                                aria-label="Siguiente reel"
                                className="w-11 h-11 rounded-full bg-white border border-[#223045]/10 text-[#223045] hover:border-[#1D8E84] hover:text-[#1D8E84] flex items-center justify-center transition-colors shadow-xs active:scale-[0.96] cursor-pointer"
                            >
                                <ChevronRight size={19} strokeWidth={1.75} />
                            </button>
                        </div>
                    </div>

                    {/* Horizontal Reels Gallery */}
                    <div
                        ref={reelsScrollerRef}
                        className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-6 pastel-scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0"
                    >
                        {PORTFOLIO_REELS.map((reel, idx) => {
                            const isUnmuted = unmutedVideoIdx === idx;
                            return (
                                <motion.article
                                    key={reel.id}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_SOFT }}
                                    className="snap-start shrink-0 w-[258px] sm:w-[290px] lg:w-[305px] flex flex-col gap-3.5"
                                >
                                    <div
                                        role="button"
                                        tabIndex={0}
                                        onClick={() =>
                                            setUnmutedVideoIdx((prev) => (prev === idx ? null : idx))
                                        }
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                setUnmutedVideoIdx((prev) =>
                                                    prev === idx ? null : idx
                                                );
                                            }
                                        }}
                                        aria-label={`${isUnmuted ? 'Silenciar' : 'Activar audio de'} ${reel.title}`}
                                        className="group relative aspect-[9/15.5] rounded-[2rem] bg-white p-2 shadow-[0_20px_44px_-22px_rgba(29,142,132,0.28)] border border-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1D8E84]"
                                    >
                                        <div className="relative w-full h-full rounded-[1.55rem] overflow-hidden bg-[#DCF4F1]">
                                            <video
                                                ref={(el) => {
                                                    videoRefs.current[idx] = el;
                                                }}
                                                src={reel.src}
                                                poster={reel.poster}
                                                autoPlay
                                                loop
                                                muted={!isUnmuted}
                                                playsInline
                                                preload="metadata"
                                                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                                            />

                                            <div className="absolute inset-0 bg-linear-to-t from-[#162733]/40 via-transparent to-[#162733]/10 pointer-events-none" />

                                            {/* Minimal Sound Toggle */}
                                            <div className="absolute top-3.5 right-3.5">
                                                <span
                                                    className={`w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-colors ${isUnmuted
                                                            ? 'bg-[#1D8E84] text-white'
                                                            : 'bg-white/88 text-[#223045] group-hover:bg-white'
                                                        }`}
                                                >
                                                    {isUnmuted ? (
                                                        <Volume2 size={15} strokeWidth={1.8} />
                                                    ) : (
                                                        <VolumeX size={15} strokeWidth={1.8} />
                                                    )}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Clean Gallery Label Below Card */}
                                    <div className="px-1.5">
                                        <h3 className="text-lg font-medium text-[#223045] tracking-tight">
                                            {reel.title}
                                        </h3>
                                        <p className="text-sm text-[#5E7287] mt-0.5">
                                            {reel.category}
                                        </p>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>

                    {/* =============================================================
                        DIRECT QUOTE MODULE (#cotizar)
                       ============================================================= */}
                    <div
                        id="cotizar"
                        className="mt-16 sm:mt-24 scroll-mt-24 pastel-aqua-card rounded-[2.25rem] p-5 sm:p-8 lg:p-11"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                            {/* Left Info Panel */}
                            <div className="lg:col-span-5 space-y-6">
                                <div className="flex items-center gap-3.5">
                                    <img
                                        src="/probar/IMG_2698.jpg"
                                        alt="Nathika sonriendo"
                                        loading="lazy"
                                        className="w-14 h-14 rounded-full object-cover object-[50%_46%] border-2 border-white shadow-sm shrink-0"
                                    />
                                    <div className="leading-snug">
                                        <p className="text-base font-semibold text-[#223045]">Nathika</p>
                                        <p className="text-sm text-[#2B6662] flex items-center gap-1.5 mt-0.5">
                                            <Clock size={14} strokeWidth={1.8} />
                                            <span>Respuesta habitual en menos de 24 h</span>
                                        </p>
                                    </div>
                                </div>

                                <h3 className="text-[2.35rem] sm:text-4xl lg:text-[2.85rem] font-medium text-[#223045] tracking-[-0.025em] leading-[1.05]">
                                    Cotiza tu próxima{' '}
                                    <span className="font-pastel-serif italic font-normal text-[#15756D] text-[1.12em]">
                                        campaña
                                    </span>
                                </h3>

                                <p className="text-base sm:text-[17px] text-[#35535A] leading-relaxed">
                                    Cuéntame el nombre de tu marca y el enfoque que buscas. Al enviar se abrirá WhatsApp con tu mensaje estructurado para agilizar la propuesta.
                                </p>

                                <div className="pt-3 space-y-3.5 border-t border-[#1D8E84]/15">
                                    <div className="flex items-center gap-3.5 text-base text-[#24434A]">
                                        <span className="w-10 h-10 rounded-full bg-white/85 flex items-center justify-center text-[#1D8E84] shrink-0">
                                            <Instagram size={18} strokeWidth={1.7} />
                                        </span>
                                        <div>
                                            <p className="text-sm text-[#4C6D73]">Instagram &amp; TikTok</p>
                                            <a
                                                href="https://instagram.com/nathikas.ve"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-medium text-[#223045] hover:text-[#1D8E84] transition-colors"
                                            >
                                                @nathikas.ve
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3.5 text-base text-[#24434A]">
                                        <span className="w-10 h-10 rounded-full bg-white/85 flex items-center justify-center text-[#1D8E84] shrink-0">
                                            <MessageCircle size={18} strokeWidth={1.7} />
                                        </span>
                                        <div>
                                            <p className="text-sm text-[#4C6D73]">Canal comercial directo</p>
                                            <span className="font-medium text-[#223045]">
                                                WhatsApp Business · +58 412 891 9386
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Clean White Form Panel */}
                            <div className="lg:col-span-7 bg-white rounded-[1.85rem] p-6 sm:p-8 lg:p-9 shadow-[0_22px_50px_-24px_rgba(29,142,132,0.22)] border border-white">
                                <form onSubmit={handleQuoteSubmit} noValidate className="space-y-5">
                                    {/* Brand Input */}
                                    <div className="flex flex-col gap-2">
                                        <label
                                            htmlFor="quote-brand"
                                            className="text-sm font-semibold uppercase tracking-[0.08em] text-[#45596F]"
                                        >
                                            Marca o proyecto *
                                        </label>
                                        <input
                                            id="quote-brand"
                                            type="text"
                                            value={brandName}
                                            onChange={(e) => {
                                                setBrandName(e.target.value);
                                                if (formError) setFormError(null);
                                            }}
                                            placeholder="Ej. Estudio Brisa, Café Origen..."
                                            className={`w-full px-4 py-3.5 rounded-2xl bg-[#F5FBFA] border text-base text-[#223045] placeholder:text-[#8DA0B2] focus:outline-none focus:bg-white transition-all ${formError
                                                    ? 'border-[#D15B6B] ring-2 ring-[#D15B6B]/15'
                                                    : 'border-[#223045]/10 focus:border-[#1D8E84] focus:ring-4 focus:ring-[#1D8E84]/10'
                                                }`}
                                        />
                                        {formError ? (
                                            <p className="text-sm text-[#B94656]">{formError}</p>
                                        ) : (
                                            <p className="text-sm text-[#6B7E93]">
                                                Incluye el nombre de tu empresa, emprendimiento o agencia.
                                            </p>
                                        )}
                                    </div>

                                    {/* Phone & Email */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="flex flex-col gap-2">
                                            <label
                                                htmlFor="quote-phone"
                                                className="text-sm font-semibold uppercase tracking-[0.08em] text-[#45596F] flex items-center gap-1.5"
                                            >
                                                <Phone size={14} strokeWidth={1.8} className="text-[#1D8E84]" />
                                                <span>Teléfono (opcional)</span>
                                            </label>
                                            <input
                                                id="quote-phone"
                                                type="tel"
                                                value={contactPhone}
                                                onChange={(e) => setContactPhone(e.target.value)}
                                                placeholder="+58 412 000 0000"
                                                className="w-full px-4 py-3.5 rounded-2xl bg-[#F5FBFA] border border-[#223045]/10 text-base text-[#223045] placeholder:text-[#8DA0B2] focus:outline-none focus:bg-white focus:border-[#1D8E84] focus:ring-4 focus:ring-[#1D8E84]/10 transition-all"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <label
                                                htmlFor="quote-email"
                                                className="text-sm font-semibold uppercase tracking-[0.08em] text-[#45596F] flex items-center gap-1.5"
                                            >
                                                <Mail size={14} strokeWidth={1.8} className="text-[#1D8E84]" />
                                                <span>Correo (opcional)</span>
                                            </label>
                                            <input
                                                id="quote-email"
                                                type="email"
                                                value={contactEmail}
                                                onChange={(e) => setContactEmail(e.target.value)}
                                                placeholder="equipo@tumarca.com"
                                                className="w-full px-4 py-3.5 rounded-2xl bg-[#F5FBFA] border border-[#223045]/10 text-base text-[#223045] placeholder:text-[#8DA0B2] focus:outline-none focus:bg-white focus:border-[#1D8E84] focus:ring-4 focus:ring-[#1D8E84]/10 transition-all"
                                            />
                                        </div>
                                    </div>

                                    {/* Custom Accessible Pastel Service Dropdown */}
                                    <div className="flex flex-col gap-2 relative" ref={selectorRef}>
                                        <span className="text-sm font-semibold uppercase tracking-[0.08em] text-[#45596F]">
                                            Servicio de interés
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => setServiceDropdownOpen((prev) => !prev)}
                                            aria-expanded={serviceDropdownOpen}
                                            className="w-full px-4 py-3.5 rounded-2xl bg-[#F5FBFA] border border-[#223045]/10 hover:border-[#1D8E84]/45 text-left flex items-center justify-between gap-3 focus:outline-none focus:border-[#1D8E84] focus:ring-4 focus:ring-[#1D8E84]/10 transition-all cursor-pointer"
                                        >
                                            <span className="text-base font-medium text-[#223045] truncate">
                                                {selectedService}
                                            </span>
                                            <ChevronDown
                                                size={18}
                                                strokeWidth={1.75}
                                                className={`text-[#1D8E84] shrink-0 transition-transform duration-200 ${serviceDropdownOpen ? 'rotate-180' : ''
                                                    }`}
                                            />
                                        </button>

                                        <AnimatePresence>
                                            {serviceDropdownOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 6 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 6 }}
                                                    transition={SPRING_TACTILE}
                                                    className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 rounded-2xl bg-white border border-[#223045]/10 shadow-[0_24px_50px_-16px_rgba(34,48,69,0.2)] p-2 max-h-72 overflow-y-auto"
                                                >
                                                    {SERVICE_OPTIONS.map((opt) => {
                                                        const active = selectedService === opt.value;
                                                        return (
                                                            <button
                                                                key={opt.value}
                                                                type="button"
                                                                onClick={() => {
                                                                    setSelectedService(opt.value);
                                                                    setServiceDropdownOpen(false);
                                                                }}
                                                                className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-start justify-between gap-3 transition-colors cursor-pointer ${active
                                                                        ? 'bg-[#E5F7F5] text-[#156962]'
                                                                        : 'hover:bg-[#F5FBFA] text-[#223045]'
                                                                    }`}
                                                            >
                                                                <div>
                                                                    <div className="flex items-center gap-2 flex-wrap">
                                                                        <span className="text-base font-medium">
                                                                            {opt.label}
                                                                        </span>
                                                                        {opt.recommended && (
                                                                            <span className="px-2 py-0.5 rounded-full bg-[#1D8E84] text-white text-xs font-semibold tracking-wide">
                                                                                360°
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                    <p className="text-sm text-[#5E7287] mt-0.5">
                                                                        {opt.desc}
                                                                    </p>
                                                                </div>
                                                                {active && (
                                                                    <Check
                                                                        size={16}
                                                                        strokeWidth={2.2}
                                                                        className="text-[#1D8E84] mt-1 shrink-0"
                                                                    />
                                                                )}
                                                            </button>
                                                        );
                                                    })}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    {/* Submit Button & Inline Feedback */}
                                    <div className="pt-2 space-y-3">
                                        <button
                                            type="submit"
                                            className="w-full py-4 px-6 rounded-full bg-[#1D8E84] hover:bg-[#17776E] text-white text-base font-medium shadow-[0_14px_30px_-10px_rgba(29,142,132,0.55)] flex items-center justify-center gap-2.5 transition-all hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                                        >
                                            <Send size={17} strokeWidth={1.8} />
                                            <span>Enviar cotización por WhatsApp</span>
                                        </button>

                                        {submittedSuccess && (
                                            <p className="text-sm text-center text-[#1B766E] font-medium">
                                                Listo: abrimos WhatsApp con los detalles de tu marca.
                                            </p>
                                        )}
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FOTO ENTRE SECCIONES: REELS Y COTIZADOR -> PREGUNTAS FRECUENTES */}
            <SectionPhotoBreak
                src="/probar/IMG_4167.jpg"
                alt="Nathika en retrato editorial con luz cálida"
                objectPosition="object-[50%_46%]"
                bgClass="bg-linear-to-b from-[#F4FBFA] via-[#F7FCFB] to-[#FAFDFC]"
            />

            {/* =================================================================
                SECTION 6: PREGUNTAS FRECUENTES — AIRY SPLIT ACCORDION
               ================================================================= */}
            <section
                id="faq"
                className="relative py-16 sm:py-24 lg:py-28 bg-[#FAFDFC] overflow-hidden"
            >
                <SubtleHibiscusContour className="hidden lg:block absolute -left-16 bottom-8 w-64 h-64 opacity-55" />

                <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                        {/* Sticky Left Header */}
                        <div className="lg:col-span-4 lg:sticky lg:top-28">
                            <h2 className="text-[2.6rem] sm:text-5xl lg:text-[3.5rem] font-medium text-[#223045] tracking-[-0.025em] leading-[1.05]">
                                Preguntas{' '}
                                <span className="font-pastel-serif italic font-normal text-[#1D8E84] text-[1.12em]">
                                    frecuentes
                                </span>
                            </h2>
                            <p className="mt-4 text-base sm:text-lg text-[#52647A] leading-relaxed">
                                Todo lo esencial sobre tiempos, entregables, contenido UGC y colaboraciones internacionales.
                            </p>

                            <div className="mt-7">
                                <button
                                    type="button"
                                    onClick={() => openWhatsAppDirect('Consulta rápida desde FAQ')}
                                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#E2F6F4] hover:bg-[#CEEFEB] text-[#166E67] text-base font-medium transition-colors active:scale-[0.98] cursor-pointer"
                                >
                                    <MessageCircle size={16} strokeWidth={1.75} />
                                    <span>¿Tienes otra pregunta? Escríbeme</span>
                                </button>
                            </div>
                        </div>

                        {/* Right Hairline Accordion */}
                        <div className="lg:col-span-8">
                            <div className="pastel-surface-card rounded-[2rem] px-6 sm:px-9 py-2 divide-y divide-[#223045]/9">
                                {INFLUENCER_FAQS.map((item, idx) => {
                                    const isOpen = openFaqIdx === idx;
                                    return (
                                        <div key={item.question} className="py-5 sm:py-6">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setOpenFaqIdx(isOpen ? null : idx)
                                                }
                                                aria-expanded={isOpen}
                                                className="w-full text-left flex items-center justify-between gap-4 group cursor-pointer"
                                            >
                                                <span className="text-lg sm:text-xl font-medium text-[#223045] group-hover:text-[#1D8E84] transition-colors leading-snug">
                                                    {item.question}
                                                </span>
                                                <span
                                                    className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${isOpen
                                                            ? 'bg-[#1D8E84] text-white rotate-180'
                                                            : 'bg-[#E6F6F4] text-[#1D8E84] group-hover:bg-[#D5F0ED]'
                                                        }`}
                                                >
                                                    <ChevronDown size={18} strokeWidth={1.85} />
                                                </span>
                                            </button>

                                            <AnimatePresence initial={false}>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{
                                                            duration: 0.3,
                                                            ease: EASE_SOFT,
                                                        }}
                                                        className="overflow-hidden"
                                                    >
                                                        <p className="pt-3.5 pr-4 sm:pr-10 text-base sm:text-[17px] text-[#52647A] leading-relaxed">
                                                            {item.answer}
                                                        </p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =================================================================
                SECTION 7: SOFT PASTEL FOOTER
               ================================================================= */}
            <footer className="w-full py-14 sm:py-16 bg-[#E6F6F4] border-t border-[#1D8E84]/12 text-[#223045]">
                <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-[#223045]/10">
                        <div className="text-center md:text-left">
                            <p className="font-pastel-serif text-3xl text-[#223045] leading-none">
                                Nathika<span className="text-[#1D8E84]">.</span>
                            </p>
                            <p className="mt-2 text-sm sm:text-base text-[#52647A]">
                                Lifestyle · Sport · Travelling · Producción 360°
                            </p>
                        </div>

                        {/* Social Buttons */}
                        <div className="flex items-center justify-center gap-2.5 sm:gap-3">
                            <a
                                href="https://instagram.com/nathikas.ve"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="w-10 h-10 rounded-full bg-white/90 hover:bg-[#1D8E84] border border-[#223045]/10 hover:border-[#1D8E84] text-[#223045] hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
                            >
                                <Instagram size={17} strokeWidth={1.7} />
                            </a>

                            <a
                                href="https://tiktok.com/@nathikas.ve"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="TikTok"
                                className="w-10 h-10 rounded-full bg-white/90 hover:bg-[#1D8E84] border border-[#223045]/10 hover:border-[#1D8E84] text-[#223045] hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
                            >
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                                </svg>
                            </a>

                            <a
                                href="https://tiktok.com/@nathikas.ve"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="YouTube"
                                className="w-10 h-10 rounded-full bg-white/90 hover:bg-[#1D8E84] border border-[#223045]/10 hover:border-[#1D8E84] text-[#223045] hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
                            >
                                <Play size={16} strokeWidth={1.7} className="ml-0.5" />
                            </a>

                            <a
                                href="https://instagram.com/nathikas.ve"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="w-10 h-10 rounded-full bg-white/90 hover:bg-[#1D8E84] border border-[#223045]/10 hover:border-[#1D8E84] text-[#223045] hover:text-white flex items-center justify-center font-semibold text-base transition-all hover:-translate-y-0.5"
                            >
                                f
                            </a>

                            <button
                                type="button"
                                onClick={() => openWhatsAppDirect('Contacto desde el Footer')}
                                aria-label="WhatsApp"
                                className="w-10 h-10 rounded-full bg-white/90 hover:bg-[#1D8E84] border border-[#223045]/10 hover:border-[#1D8E84] text-[#223045] hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5 cursor-pointer"
                            >
                                <MessageCircle size={17} strokeWidth={1.7} />
                            </button>

                            <a
                                href="/tienda"
                                className="ml-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/90 hover:bg-white border border-[#223045]/10 text-sm font-medium text-[#223045] transition-colors"
                            >
                                <ShoppingBag size={14} strokeWidth={1.7} />
                                <span>Tienda</span>
                            </a>
                        </div>
                    </div>

                    <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#596E82]">
                        <p>
                            &copy; {new Date().getFullYear()} Nathika. Todos los derechos reservados.
                        </p>
                        <p>
                            Diseñado por{' '}
                            <a
                                href="https://alfredomendoza.netlify.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-[#1B766E] hover:text-[#223045] underline underline-offset-4 transition-colors"
                            >
                                Alfredo Mendoza
                            </a>
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

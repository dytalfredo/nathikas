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
    Check,
    TrendingUp,
    Eye,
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
const REVEAL_ONCE = { once: true, amount: 0.12 } as const;

const WHATSAPP_NUMBER = '584128919386';

const NAV_LINKS = [
    { label: 'Sobre mí', href: '#sobre-nathika' },
    { label: 'Métricas', href: '#metricas' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Reels', href: '#reels-carousel' },
    { label: 'Preguntas', href: '#faq' },
];

const CLIENT_BRAND_LOGOS = [
    { name: 'Lidotel Margarita', src: '/influencer/logos/03-lidotel.webp' },
    { name: 'Río Supermarket', src: '/influencer/logos/08-rio.webp' },
    { name: 'JAC Margarita', src: '/influencer/logos/10-jac-margarita.webp' },
    { name: 'America Margarita Boutique', src: '/influencer/logos/11-america-margarita.webp' },
    { name: 'Infinito Producciones', src: '/influencer/logos/13-infinito.webp' },
    { name: '1900 Night Life', src: '/influencer/logos/05-1900-night-life.webp' },
    { name: 'Ánima', src: '/influencer/logos/06-anima.webp' },
    { name: 'Maxter Cell', src: '/influencer/logos/02-maxter-cell.webp' },
    { name: 'Cardenales', src: '/influencer/logos/07-cardenales.webp' },
    { name: 'TS', src: '/influencer/logos/04-ts.webp' },
    { name: 'Cabañas Playa', src: '/influencer/logos/12-cabanas-playa.webp' },
    { name: 'M Brand', src: '/influencer/logos/01-m-brand.webp' },
];

const HERO_QUICK_STATS = [
    { value: '13.5M', label: 'Visualizaciones · 60 días' },
    { value: '5.0M', label: 'Espectadores únicos' },
    { value: '112.7K', label: 'Seguidores totales' },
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
        id: 'views',
        label: 'Visualizaciones',
        value: '13.5M',
        sublabel: '13,510,727 totales · 60 días',
        icon: TrendingUp,
    },
    {
        id: 'viewers',
        label: 'Espectadores',
        value: '5.0M',
        sublabel: '5,042,675 únicos · 60 días',
        icon: Eye,
    },
    {
        id: 'reels',
        label: 'Vistas en Reels',
        value: '9.6M',
        sublabel: '+ 3M Historias · 927K Posts',
        icon: Film,
    },
    {
        id: 'followers',
        label: 'Seguidores',
        value: '112.7K',
        sublabel: '+2,558 netos · últimos 30 días',
        icon: Users,
    },
];

const AGE_GROUPS = [
    { range: '18 – 24 años', pct: '15.3%', width: '39%', tier: 'mid' as const },
    { range: '25 – 34 años', pct: '31.5%', width: '82%', tier: 'primary' as const },
    { range: '35 – 44 años', pct: '25.8%', width: '67%', tier: 'secondary' as const },
    { range: '45 – 54 años', pct: '17.8%', width: '46%', tier: 'mid' as const },
    { range: 'Otros (13–17 / 55+)', pct: '9.6%', width: '25%', tier: 'light' as const },
];

const INTERNATIONAL_COUNTRIES = [
    { name: 'México', pct: '16.9%' },
    { name: 'Estados Unidos', pct: '10.1%' },
    { name: 'Colombia', pct: '9.7%' },
    { name: 'Argentina', pct: '4.4%' },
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

const PORTFOLIO_REELS: { id: string; index: string; url: string; poster: string | null }[] = [
    { id: 'DfTGJfcOTmL', index: '01', url: 'https://www.instagram.com/reel/DfTGJfcOTmL/', poster: '/influencer/opt/ig-reel-01.webp' },
    { id: 'DfOKfp6uNuF', index: '02', url: 'https://www.instagram.com/reel/DfOKfp6uNuF/', poster: '/influencer/opt/ig-reel-02.webp' },
    { id: 'Dehx_dqP4OO', index: '03', url: 'https://www.instagram.com/reel/Dehx_dqP4OO/', poster: '/influencer/opt/ig-reel-03.webp' },
    { id: 'DesJOwNvRoj', index: '04', url: 'https://www.instagram.com/reel/DesJOwNvRoj/', poster: '/influencer/opt/ig-reel-04.webp' },
    { id: 'DgNfM_QuXw7', index: '05', url: 'https://www.instagram.com/reel/DgNfM_QuXw7/', poster: '/influencer/opt/ig-reel-05.webp' },
    { id: 'DgiV4tDhEZ0', index: '06', url: 'https://www.instagram.com/reel/DgiV4tDhEZ0/', poster: '/influencer/opt/ig-reel-06.webp' },
    { id: 'DhdgyukJtE5', index: '07', url: 'https://www.instagram.com/reel/DhdgyukJtE5/', poster: '/influencer/opt/ig-reel-07.webp' },
    { id: 'DgJA8Zbvilb', index: '08', url: 'https://www.instagram.com/reel/DgJA8Zbvilb/', poster: '/influencer/opt/ig-reel-08.webp' },
    { id: 'Dfk5a_YvdaW', index: '09', url: 'https://www.instagram.com/reel/Dfk5a_YvdaW/', poster: '/influencer/opt/ig-reel-09.webp' },
    { id: 'DfILx18M4VX', index: '10', url: 'https://www.instagram.com/reel/DfILx18M4VX/', poster: null },
    { id: 'DeA2A06Os53', index: '11', url: 'https://www.instagram.com/reel/DeA2A06Os53/', poster: null },
    { id: 'DgLtIOevCWs', index: '12', url: 'https://www.instagram.com/reel/DgLtIOevCWs/', poster: '/influencer/opt/ig-reel-12.webp' },
];

const INITIAL_AUTO_REEL_IDS = PORTFOLIO_REELS.slice(0, 4).map((r) => r.id);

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
            'Podemos activar la campaña directamente en mis canales principales (Instagram, TikTok y Facebook) para llegar a mi comunidad, o producir piezas UGC exclusivas para que tu marca las utilice en sus redes y pauta publicitaria.',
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
            'Sí. El 31.5% de mi audiencia principal se concentra en Venezuela y el 68.5% corresponde a alcance internacional activo —encabezado por México (16.9%), Estados Unidos (10.1%), Colombia (9.7%) y Argentina (4.4%), con un 97.3% de público hispanohablante—, trabajando con marcas locales e internacionales.',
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
            <g stroke="#1D8E84" strokeWidth="1.35" strokeOpacity="0.28">
                <path
                    d="M110 110 C92 78, 102 36, 126 34 C150 32, 152 72, 110 110 Z"
                    fill="#BCECE7"
                    fillOpacity="0.22"
                />
                <path
                    d="M110 110 C142 94, 184 106, 184 130 C184 154, 144 152, 110 110 Z"
                    fill="#BCECE7"
                    fillOpacity="0.18"
                />
                <path
                    d="M110 110 C126 144, 114 186, 90 186 C66 186, 68 146, 110 110 Z"
                    fill="#BCECE7"
                    fillOpacity="0.22"
                />
                <path
                    d="M110 110 C76 124, 36 112, 36 88 C36 64, 76 66, 110 110 Z"
                    fill="#BCECE7"
                    fillOpacity="0.18"
                />
                <path
                    d="M110 110 C78 86, 60 50, 78 36 C96 22, 116 62, 110 110 Z"
                    fill="#BCECE7"
                    fillOpacity="0.2"
                />
                {/* Delicate inner petal veins */}
                <path d="M110 110 C114 84, 119 66, 124 52" strokeOpacity="0.18" />
                <path d="M110 110 C136 113, 154 120, 166 126" strokeOpacity="0.18" />
                <path d="M110 110 C106 136, 100 154, 94 168" strokeOpacity="0.18" />
                <path d="M110 110 C84 106, 66 99, 54 92" strokeOpacity="0.18" />
                <path d="M110 110 C96 88, 88 70, 82 54" strokeOpacity="0.18" />
                {/* Signature hibiscus stamen */}
                <path d="M110 110 C124 88, 140 74, 156 58" strokeDasharray="3 4" strokeOpacity="0.35" />
                <circle cx="159" cy="55" r="3.2" fill="#87D1E8" fillOpacity="0.4" />
                <circle cx="152" cy="52" r="2" fill="#1D8E84" fillOpacity="0.3" />
                <circle cx="162" cy="63" r="2" fill="#1D8E84" fillOpacity="0.3" />
                <circle cx="110" cy="110" r="5.5" fill="#B8ECE7" fillOpacity="0.55" />
            </g>
        </svg>
    );
});

/** Brand hibiscus flower emblem used as header/footer logo (matches favicon-flor.svg) */
const HibiscusLogoMark = React.memo(function HibiscusLogoMark({
    className = 'w-9 h-9',
}: {
    className?: string;
}) {
    return (
        <svg
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className={`shrink-0 ${className}`}
        >
            <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="18"
                fill="#D4F4F0"
                stroke="#1D8E84"
                strokeOpacity="0.22"
                strokeWidth="2"
            />
            <g stroke="#1D8E84" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round">
                <path d="M32 32 C26 22, 29 10, 36.5 9.5 C44 9, 44.5 21, 32 32 Z" fill="#FFFFFF" fillOpacity="0.94" />
                <path d="M32 32 C41.5 27, 54 30.5, 54 38 C54 45.5, 42 44.5, 32 32 Z" fill="#FFFFFF" fillOpacity="0.9" />
                <path d="M32 32 C37 42, 33.5 54.5, 26 54.5 C18.5 54.5, 19.5 42.5, 32 32 Z" fill="#FFFFFF" fillOpacity="0.94" />
                <path d="M32 32 C22 36.5, 10 32.5, 10 25.5 C10 18.5, 22 19, 32 32 Z" fill="#FFFFFF" fillOpacity="0.9" />
                <path d="M32 32 C22.5 25, 17 14, 22.5 10 C28 6, 34 18, 32 32 Z" fill="#FFFFFF" fillOpacity="0.92" />
                <path d="M32 32 C37 25.5, 41.5 21, 46 16.5" stroke="#15756D" strokeWidth="1.8" />
                <circle cx="47.2" cy="15.3" r="2.2" fill="#2CA3CE" stroke="#15756D" strokeWidth="1.3" />
                <circle cx="32" cy="32" r="3.4" fill="#1D8E84" stroke="#FFFFFF" strokeWidth="1.2" />
            </g>
        </svg>
    );
});

/** Airy editorial photo interlude with art-directed desktop & mobile WebP crops and optional die-cut sticker */
const SectionPhotoBreak = React.memo(function SectionPhotoBreak({
    desktopSrc,
    mobileSrc,
    alt,
    bgClass = 'bg-linear-to-b from-[#FAFDFC] via-[#EDF9F7] to-[#EAF8F6]',
    stickerSrc,
    stickerAlt,
}: {
    desktopSrc: string;
    mobileSrc: string;
    alt: string;
    bgClass?: string;
    stickerSrc?: string;
    stickerAlt?: string;
}) {
    return (
        <div className={`w-full py-10 sm:py-14 lg:py-16 ${bgClass}`}>
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={REVEAL_ONCE}
                    transition={{ duration: 0.65, ease: EASE_SOFT }}
                    className="relative max-w-[920px] mx-auto"
                >
                    <div
                        aria-hidden="true"
                        className="absolute -inset-2.5 sm:-inset-4 rounded-[2.4rem] sm:rounded-[2.8rem] bg-linear-to-br from-[#C8F2ED]/85 via-[#DFF7F5]/80 to-[#D6EFFA]/85 border border-white/80 -z-10"
                    />
                    <div className="rounded-[2rem] sm:rounded-[2.35rem] bg-white p-2.5 sm:p-3 shadow-[0_24px_60px_-26px_rgba(29,142,132,0.28)] border border-white">
                        <div className="aspect-[4/5] sm:aspect-[16/10] rounded-[1.55rem] sm:rounded-[1.85rem] overflow-hidden bg-[#DCF4F1]">
                            <picture className="block w-full h-full">
                                <source media="(min-width: 640px)" srcSet={desktopSrc} type="image/webp" />
                                <img
                                    src={mobileSrc}
                                    alt={alt}
                                    width={840}
                                    height={1050}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover object-center"
                                />
                            </picture>
                        </div>
                    </div>

                    {stickerSrc && (
                        <motion.img
                            src={stickerSrc}
                            alt={stickerAlt || 'Sticker de Nathika'}
                            width={281}
                            height={680}
                            loading="lazy"
                            decoding="async"
                            initial={{ opacity: 0, y: 18, scale: 0.9, rotate: 9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 4 }}
                            viewport={REVEAL_ONCE}
                            transition={{ duration: 0.68, delay: 0.16, ease: EASE_SOFT }}
                            className="pointer-events-none select-none absolute -bottom-5 right-2 sm:-bottom-8 sm:-right-4 lg:-bottom-10 lg:-right-6 z-20 w-[108px] sm:w-[146px] lg:w-[172px] h-auto drop-shadow-[0_14px_22px_rgba(14,46,56,0.32)]"
                        />
                    )}
                </motion.div>
            </div>
        </div>
    );
});

interface CatalogHotspot {
    id: string;
    brand: string;
    category: string;
    product: string;
    image: string;
    urlLabel: string;
    x: string;
    y: string;
}

const MOTO_CATALOG_HOTSPOTS: CatalogHotspot[] = [
    {
        id: 'bandana',
        brand: 'Solare Silk',
        category: 'Accesorio',
        product: 'Pañuelo de Seda Brisa Nocturna',
        image: '/influencer/opt/catalog-bandana.webp',
        urlLabel: 'solaresilk.com',
        x: '42%',
        y: '24%',
    },
    {
        id: 'body',
        brand: 'Aura Sport',
        category: 'Indumentaria',
        product: 'Body con Tirantes Coral Pulse',
        image: '/influencer/opt/catalog-body.webp',
        urlLabel: 'aurasport.ve',
        x: '48%',
        y: '43%',
    },
    {
        id: 'pantalon',
        brand: 'Terra Nomad',
        category: 'Streetwear',
        product: 'Pantalón Cargo Militar Expedición 04',
        image: '/influencer/opt/catalog-pantalon.webp',
        urlLabel: 'terranomad.co',
        x: '59%',
        y: '61%',
    },
    {
        id: 'moto',
        brand: 'Kora Motors',
        category: 'Vehículo',
        product: 'Cuatrimoto ATV KD200 Playera',
        image: '/influencer/opt/catalog-moto.webp',
        urlLabel: 'koramotors.com',
        x: '20%',
        y: '67%',
    },
];

const InteractiveMotoPostcard = React.memo(function InteractiveMotoPostcard() {
    const [selectedId, setSelectedId] = useState<string>(MOTO_CATALOG_HOTSPOTS[0].id);
    const [mobileOpen, setMobileOpen] = useState(false);

    const selectedSpot =
        MOTO_CATALOG_HOTSPOTS.find((spot) => spot.id === selectedId) ?? MOTO_CATALOG_HOTSPOTS[0];
    const mobileSpot = mobileOpen ? selectedSpot : null;

    useEffect(() => {
        if (!mobileOpen) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMobileOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [mobileOpen]);

    return (
        <section
            id="catalogo-interactivo"
            className="relative py-16 sm:py-22 lg:py-26 bg-linear-to-b from-[#F4FBFA] via-[#F7FCFB] to-[#FAFDFC] overflow-hidden"
        >
            <SubtleHibiscusContour className="pointer-events-none absolute -right-14 -top-8 w-44 h-44 sm:w-64 sm:h-64 -rotate-12 opacity-45" />

            <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
                {/* Epic Editorial Section Title (No mini-titles, big & expressive on mobile and desktop) */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={REVEAL_ONCE}
                    transition={{ duration: 0.65, ease: EASE_SOFT }}
                    className="mb-10 sm:mb-12 lg:mb-14 max-w-3xl"
                >
                    <h2 className="text-[2.5rem] sm:text-5xl lg:text-[3.45rem] font-medium text-[#223045] tracking-[-0.025em] leading-[1.05]">
                        Toda marca tiene una{' '}
                        <span className="font-pastel-serif italic font-normal text-[#1D8E84] text-[1.12em]">
                            aventura que contar.
                        </span>
                    </h2>
                    <p className="mt-4 text-base sm:text-lg lg:text-xl text-[#4E6178] leading-relaxed max-w-2xl">
                        Desde moda y accesorios hasta vehículos o experiencias: explora cada detalle en la foto y mira cómo cualquier producto cobra vida de forma natural.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center">
                    {/* Left Column: Clean Borderless Interactive Photo + Only @nathika._ Below */}
                    <motion.figure
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={REVEAL_ONCE}
                        transition={{ duration: 0.72, ease: EASE_SOFT }}
                        className="lg:col-span-6 relative max-w-[540px] lg:max-w-none w-full mx-auto"
                    >
                        <div
                            onClick={() => setMobileOpen(false)}
                            className="relative aspect-[3/4] rounded-[1.55rem] overflow-hidden bg-[#123B58] shadow-[0_22px_54px_-22px_rgba(22,42,58,0.28)]"
                        >
                            <img
                                src="/nuevas/motonathikas.webp"
                                alt="Nathika sobre cuatrimoto bajo el cielo azul abierto"
                                width={2427}
                                height={3242}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover select-none"
                            />

                            {/* Subtle deep-sky top veil for crisp cursive contrast */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 top-0 h-[26%] bg-linear-to-b from-[#041E3A]/34 via-[#062B50]/12 to-transparent"
                            />

                            {/* Animated Cursive Postcard Text placed cleanly in the upper open blue sky */}
                            <div className="pointer-events-none select-none absolute inset-x-5 top-3.5 sm:inset-x-8 sm:top-5 z-10 text-left">
                                <motion.p
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={REVEAL_ONCE}
                                    transition={{ duration: 0.72, delay: 0.14, ease: EASE_SOFT }}
                                    className="font-postcard-script font-bold text-[1.85rem] sm:text-[2.65rem] text-white leading-[1.04] drop-shadow-[0_4px_18px_rgba(4,24,48,0.52)]"
                                >
                                    Sin guiones,
                                </motion.p>
                                <motion.p
                                    initial={{ opacity: 0, y: 14 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={REVEAL_ONCE}
                                    transition={{ duration: 0.78, delay: 0.28, ease: EASE_SOFT }}
                                    className="font-postcard-script font-semibold text-[1.85rem] sm:text-[2.65rem] text-[#EAFFFD] leading-[1.06] drop-shadow-[0_4px_18px_rgba(4,24,48,0.52)]"
                                >
                                    solo aventura real.
                                </motion.p>
                            </div>

                            {/* Subtle, Non-Invasive Interactive Catalog Hotspot Circles */}
                            {MOTO_CATALOG_HOTSPOTS.map((spot) => {
                                const isSelected = selectedId === spot.id;
                                const isActiveMobile = mobileOpen && isSelected;
                                return (
                                    <div
                                        key={spot.id}
                                        style={{ left: spot.x, top: spot.y }}
                                        className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group"
                                    >
                                        <button
                                            type="button"
                                            aria-label={`Ver ${spot.product} de ${spot.brand}`}
                                            aria-pressed={isSelected}
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                if (isSelected && mobileOpen) {
                                                    setMobileOpen(false);
                                                } else {
                                                    setSelectedId(spot.id);
                                                    setMobileOpen(true);
                                                }
                                            }}
                                            className="relative p-2.5 -m-2.5 flex items-center justify-center cursor-pointer focus:outline-none group/btn"
                                        >
                                            <span
                                                aria-hidden="true"
                                                className={`pointer-events-none absolute w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#9EE4DD]/38 animate-ping [animation-duration:3.2s] ${isSelected ? 'lg:hidden' : ''
                                                    } ${isActiveMobile ? 'hidden' : ''}`}
                                            />

                                            <span
                                                className={`relative w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center transition-all duration-200 group-focus-visible/btn:ring-2 group-focus-visible/btn:ring-[#1D8E84] group-focus-visible/btn:ring-offset-1 ${isSelected
                                                    ? `${isActiveMobile
                                                        ? 'bg-[#1D8E84]/92 border border-white/95 text-white shadow-[0_0_0_3px_rgba(158,228,221,0.45)] scale-110'
                                                        : 'bg-white/72 border border-white/95 text-[#1D8E84] shadow-[0_3px_10px_rgba(12,34,48,0.28)]'
                                                    } lg:bg-[#1D8E84]/92 lg:border-white/95 lg:text-white lg:shadow-[0_0_0_3px_rgba(158,228,221,0.45)] lg:scale-110`
                                                    : 'bg-white/72 border border-white/95 text-[#1D8E84] shadow-[0_3px_10px_rgba(12,34,48,0.28)] group-hover/btn:scale-115 group-hover/btn:bg-white/92'
                                                    }`}
                                            >
                                                {isActiveMobile ? (
                                                    <>
                                                        <X size={11} strokeWidth={2.5} className="lg:hidden" />
                                                        <span className="hidden lg:block w-1.5 h-1.5 rounded-full bg-white" />
                                                    </>
                                                ) : isSelected ? (
                                                    <span className="w-2 h-2 rounded-full bg-[#1D8E84] lg:w-1.5 lg:h-1.5 lg:bg-white" />
                                                ) : (
                                                    <span className="w-2 h-2 rounded-full bg-[#1D8E84]" />
                                                )}
                                            </span>
                                        </button>

                                        {/* Subtle desktop hover tag */}
                                        {!isSelected && (
                                            <span className="pointer-events-none hidden lg:block absolute left-1/2 -translate-x-1/2 -top-8 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-white/92 border border-[#BCECE7] text-[#223045] text-[11px] font-medium shadow-[0_6px_16px_-6px_rgba(22,42,58,0.25)] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                                                {spot.brand}
                                            </span>
                                        )}
                                    </div>
                                );
                            })}

                            {/* Mobile / Tablet In-Photo Product Popover Card — Always Bottom so Nathika's face stays unobstructed */}
                            <AnimatePresence mode="wait">
                                {mobileSpot && (
                                    <motion.div
                                        key={mobileSpot.id}
                                        initial={{ opacity: 0, y: 12, scale: 0.97 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                                        transition={SPRING_TACTILE}
                                        onClick={(event) => event.stopPropagation()}
                                        className="lg:hidden absolute inset-x-3 sm:inset-x-4 bottom-3 sm:bottom-4 z-30"
                                    >
                                        <div className="rounded-[1.35rem] bg-white/96 border border-[#BCECE7] p-2.5 sm:p-3.5 shadow-[0_22px_50px_-14px_rgba(22,42,58,0.38)] flex items-center gap-3 sm:gap-4">
                                            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-[1rem] overflow-hidden bg-[#EDF9F7] border border-[#1D8E84]/14 shrink-0">
                                                <img
                                                    src={mobileSpot.image}
                                                    alt={`${mobileSpot.product} — ${mobileSpot.brand}`}
                                                    width={520}
                                                    height={520}
                                                    decoding="async"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-start justify-between gap-2">
                                                    <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-[#1D8E84]">
                                                        {mobileSpot.brand} · {mobileSpot.category}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        aria-label="Cerrar tarjeta de producto"
                                                        onClick={() => setMobileOpen(false)}
                                                        className="w-7 h-7 rounded-full bg-[#F3FBFA] hover:bg-[#E5F7F5] text-[#52667A] hover:text-[#1D8E84] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                                                    >
                                                        <X size={14} strokeWidth={2.2} />
                                                    </button>
                                                </div>

                                                <h3 className="text-sm sm:text-base font-semibold text-[#223045] leading-snug mt-0.5">
                                                    {mobileSpot.product}
                                                </h3>

                                                <span
                                                    aria-disabled="true"
                                                    className="mt-2.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E5F7F5] border border-[#1D8E84]/20 text-[#156962] text-xs sm:text-sm font-medium cursor-default select-none"
                                                >
                                                    <span>{mobileSpot.urlLabel}</span>
                                                    <ArrowUpRight size={14} strokeWidth={2} className="opacity-70" />
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Only @nathika._ cleanly below the photo — zero surrounding decoration */}
                        <figcaption className="pt-3 px-1 flex items-center justify-start">
                            <a
                                href="https://www.instagram.com/nathika._/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-pastel-serif italic text-lg sm:text-xl text-[#1D8E84] hover:text-[#156962] leading-none transition-colors"
                            >
                                @nathika._
                            </a>
                        </figcaption>
                    </motion.figure>

                    {/* Right Column (Desktop): Spacious Interactive Product & Brand Showcase */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={REVEAL_ONCE}
                        transition={{ duration: 0.72, delay: 0.08, ease: EASE_SOFT }}
                        className="hidden lg:flex lg:col-span-6 flex-col gap-5"
                    >
                        <div className="rounded-[1.85rem] bg-white border border-[#BCECE7]/85 p-6 xl:p-7 shadow-[0_22px_54px_-26px_rgba(29,142,132,0.22)]">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={selectedSpot.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.28, ease: EASE_SOFT }}
                                >
                                    {/* Large Crisp Cropped Product + Fictional Brand Logo */}
                                    <div className="w-full max-w-[350px] xl:max-w-[380px] mx-auto aspect-square rounded-[1.35rem] overflow-hidden bg-[#EDF9F7] border border-[#1D8E84]/12">
                                        <img
                                            src={selectedSpot.image}
                                            alt={`${selectedSpot.product} — ${selectedSpot.brand}`}
                                            width={520}
                                            height={520}
                                            decoding="async"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    {/* Product Details & Brand Link */}
                                    <div className="mt-5 flex items-end justify-between gap-4">
                                        <div className="min-w-0">
                                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D8E84]">
                                                {selectedSpot.brand} · {selectedSpot.category}
                                            </p>
                                            <h3 className="text-xl xl:text-2xl font-semibold text-[#223045] leading-snug mt-1">
                                                {selectedSpot.product}
                                            </h3>
                                        </div>

                                        <span
                                            aria-disabled="true"
                                            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#E5F7F5] border border-[#1D8E84]/20 text-[#156962] text-sm font-medium cursor-default select-none"
                                        >
                                            <span>{selectedSpot.urlLabel}</span>
                                            <ArrowUpRight size={15} strokeWidth={2} className="opacity-70" />
                                        </span>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* 4-Piece Interactive Thumbnail Strip Synced With Photo Hotspots */}
                        <div className="grid grid-cols-4 gap-3">
                            {MOTO_CATALOG_HOTSPOTS.map((spot) => {
                                const isSelected = selectedId === spot.id;
                                return (
                                    <button
                                        key={spot.id}
                                        type="button"
                                        onClick={() => setSelectedId(spot.id)}
                                        className={`group rounded-[1.15rem] p-2 bg-white border text-left transition-all duration-200 cursor-pointer ${isSelected
                                            ? 'border-[#1D8E84] ring-2 ring-[#9EE4DD]/75 shadow-[0_12px_26px_-14px_rgba(29,142,132,0.45)]'
                                            : 'border-[#223045]/8 opacity-75 hover:opacity-100 hover:border-[#8AD7CF]'
                                            }`}
                                    >
                                        <div className="aspect-square rounded-[0.8rem] overflow-hidden bg-[#EDF9F7]">
                                            <img
                                                src={spot.image}
                                                alt={spot.brand}
                                                width={520}
                                                height={520}
                                                loading="lazy"
                                                decoding="async"
                                                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                                            />
                                        </div>
                                        <p
                                            className={`mt-2 text-xs font-medium truncate text-center transition-colors ${isSelected ? 'text-[#156962]' : 'text-[#52667A]'
                                                }`}
                                        >
                                            {spot.brand}
                                        </p>
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
});

export default function InfluencerLanding(_props: Props) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeReelIds, setActiveReelIds] = useState<string[]>(INITIAL_AUTO_REEL_IDS);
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

    const activateSingleReel = (reelId: string, cardEl?: HTMLElement | null) => {
        // Exclusive playback: unmounts every other Instagram embed so no other video keeps playing
        setActiveReelIds([reelId]);
        if (cardEl) {
            cardEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
    };

    const closeReel = (reelId: string) => {
        setActiveReelIds((prev) => prev.filter((id) => id !== reelId));
    };

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (selectorRef.current && !selectorRef.current.contains(event.target as Node)) {
                setServiceDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleOutsideClick);
        return () => document.removeEventListener('mousedown', handleOutsideClick);
    }, []);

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
                    {/* Brand Wordmark with Hibiscus SVG Logo */}
                    <a
                        href="#hero"
                        className="flex items-center gap-2.5 group focus:outline-none"
                    >
                        <HibiscusLogoMark className="w-9 h-9 transition-transform duration-300 group-hover:rotate-12" />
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
                            <div className="px-6 py-6 flex flex-col gap-0.5">
                                {NAV_LINKS.map((link) => (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="py-3.5 font-pastel-serif text-[2rem] leading-[1.1] tracking-[-0.01em] text-[#223045] hover:text-[#1D8E84] border-b border-[#223045]/8 flex items-center justify-between transition-colors"
                                    >
                                        <span>{link.label}</span>
                                        <ArrowUpRight size={18} strokeWidth={1.6} className="text-[#1D8E84]/60" />
                                    </a>
                                ))}

                                <div className="pt-6 flex flex-col gap-3">
                                    <a
                                        href="#cotizar"
                                        onClick={() => setMenuOpen(false)}
                                        className="w-full py-4 px-5 rounded-full bg-[#1D8E84] text-white text-[1.0625rem] font-medium text-center flex items-center justify-center gap-2 shadow-[0_12px_24px_-10px_rgba(29,142,132,0.5)]"
                                    >
                                        <span>Cotizar campaña</span>
                                        <ArrowUpRight size={17} strokeWidth={1.8} />
                                    </a>
                                    <a
                                        href="/tienda"
                                        className="w-full py-4 px-5 rounded-full bg-white border border-[#223045]/10 text-[#223045] text-[1.0625rem] font-medium text-center flex items-center justify-center gap-2"
                                    >
                                        <ShoppingBag size={17} strokeWidth={1.7} />
                                        <span>Ir a la tienda de gomitas</span>
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* =================================================================
                SECTION 1: POSTAL HERO + SOBRE NATHIKA (FUSIONADOS)
               ================================================================= */}
            <section
                id="hero"
                className="relative w-full py-8 sm:py-14 lg:py-20 bg-linear-to-b from-[#F4FBFA] via-[#F7FCFB] to-[#FAFDFC] overflow-x-clip"
            >
                {/* Soft pastel aqua & coastal sky ambient wash (pure CSS radial-gradient, zero GPU blur cost) */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 pastel-hero-glow" />

                <SubtleHibiscusContour className="absolute -right-12 top-2 w-44 h-44 sm:w-64 sm:h-64 lg:w-72 lg:h-72 opacity-80" />
                <SubtleHibiscusContour className="absolute -left-14 bottom-6 w-36 h-36 sm:w-52 sm:h-52 rotate-45 opacity-60" />

                <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start">
                        {/* FIRST (Top on Mobile, Left Sticky on Desktop): Airy Pastel Caribbean Postcard + Overlapping Inset Portrait */}
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.72, ease: EASE_SOFT }}
                            className="lg:col-span-5 lg:sticky lg:top-24 relative"
                        >
                            <div className="relative max-w-[500px] mx-auto lg:mx-0">
                                {/* Soft pastel mint-aqua backdrop frame */}
                                <div
                                    aria-hidden="true"
                                    className="absolute -inset-3 sm:-inset-4 rounded-[2.5rem] bg-linear-to-br from-[#C8F2ED] via-[#DFF7F5] to-[#D6EFFA] border border-white/80 -z-10"
                                />

                                {/* Main Postcard Frame (preserves exact original 3:4 aspect ratio of playanathikas.webp) */}
                                <div className="relative rounded-[2.1rem] bg-white p-2.5 sm:p-3 pb-4 sm:pb-4.5 shadow-[0_24px_60px_-24px_rgba(29,142,132,0.28)] border border-white">
                                    <div className="relative aspect-[3/4] rounded-[1.55rem] overflow-hidden bg-[#DCF4F1]">
                                        <img
                                            src="/nuevas/playanathikas.webp"
                                            alt="Nathika en aguas cristalinas del Caribe sobre tabla de paddleboard"
                                            width={1512}
                                            height={2016}
                                            {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
                                            decoding="sync"
                                            className="w-full h-full object-cover"
                                        />

                                        {/* Whisper-soft sky veil for crisp editorial postcard legibility */}
                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-x-0 top-0 h-[40%] bg-linear-to-b from-[#062952]/26 via-[#0A3A70]/10 to-transparent"
                                        />

                                        {/* Epic Animated Cursive Postcard Typography Placed in the Open Blue Sky */}
                                        <div className="pointer-events-none select-none absolute inset-x-5 top-5 sm:inset-x-8 sm:top-7 z-10 text-left">
                                            <motion.p
                                                initial={{ opacity: 0, y: 12 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.72, delay: 0.24, ease: EASE_SOFT }}
                                                className="font-postcard-script font-bold text-[1.95rem] sm:text-[2.6rem] xl:text-[2.85rem] text-white leading-[1.06] drop-shadow-[0_4px_18px_rgba(6,32,68,0.44)]"
                                            >
                                                La aventura empieza
                                            </motion.p>
                                            <motion.p
                                                initial={{ opacity: 0, y: 14 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.78, delay: 0.38, ease: EASE_SOFT }}
                                                className="font-postcard-script font-semibold text-[1.95rem] sm:text-[2.6rem] xl:text-[2.85rem] text-[#EAFFFD] leading-[1.08] mt-0.5 drop-shadow-[0_4px_18px_rgba(6,32,68,0.44)]"
                                            >
                                                cuando se comparte.
                                            </motion.p>
                                        </div>
                                    </div>

                                    {/* Subtle Postcard Mat Footer Strip */}
                                    <div className="pt-3 sm:pt-3.5 px-2.5 flex items-center justify-start">
                                        <a
                                            href="https://www.instagram.com/nathika._/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-pastel-serif italic text-lg sm:text-xl text-[#1D8E84] hover:text-[#156962] leading-none transition-colors"
                                        >
                                            @nathika._
                                        </a>
                                    </div>
                                </div>

                                {/* Secondary Floating Soft Inset Card Kept Intact (Desktop & Tablet) */}
                                <motion.div
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.72, delay: 0.3, ease: EASE_SOFT }}
                                    className="hidden sm:block absolute -right-5 xl:-right-8 bottom-10 w-32 xl:w-40 rounded-[1.45rem] bg-white p-2 shadow-[0_22px_45px_-16px_rgba(34,48,69,0.22)] border border-white z-20"
                                >
                                    <div className="aspect-[3/4] rounded-[1.05rem] overflow-hidden bg-[#DCF4F1]">
                                        <img
                                            src="/influencer/opt/hero-inset.webp"
                                            alt="Nathika en retrato lifestyle casual"
                                            width={380}
                                            height={506}
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-cover object-center"
                                        />
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>

                        {/* SECOND (Below Postcard on Mobile, Right Column on Desktop): Fused "Hola, soy Nathika" + Bio + CTAs + Quick Stats + Official Channels */}
                        <motion.div
                            id="sobre-nathika"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.72, delay: 0.08, ease: EASE_SOFT }}
                            className="lg:col-span-7 flex flex-col items-start text-left scroll-mt-24 pt-2 lg:pt-1"
                        >
                            <h1 className="text-[2.85rem] sm:text-[3.75rem] xl:text-[4.45rem] font-medium text-[#223045] leading-[1.03] tracking-[-0.03em] mb-7">
                                Hola, soy Nathika,{' '}
                                <span className="font-pastel-serif italic font-normal text-[#1D8E84] text-[1.12em] block">
                                    creadora de comunidades.
                                </span>
                            </h1>

                            {/* Primary & Secondary Actions */}
                            <div className="flex flex-wrap items-center gap-3.5 mb-9 w-full sm:w-auto">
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
                            <div className="w-full py-7 border-y border-[#223045]/10 grid grid-cols-3 gap-4 sm:gap-8 mb-8">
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

                            {/* Fused Personal Story ("Me llamo Nathalia...") */}
                            <div className="w-full divide-y divide-[#223045]/10">
                                {BIO_PILLARS.map((item, index) => (
                                    <motion.div
                                        key={item.index}
                                        initial={{ opacity: 0, y: 14 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={REVEAL_ONCE}
                                        transition={{
                                            duration: 0.55,
                                            delay: index * 0.05,
                                            ease: EASE_SOFT,
                                        }}
                                        className="py-4 sm:py-5 first:pt-0"
                                    >
                                        <p className="text-lg sm:text-[1.32rem] text-[#394A60] leading-[1.45] font-normal">
                                            {item.content}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Signature + Official Social Channels */}
                            <div className="w-full mt-9 pt-7 border-t border-[#223045]/10 space-y-6">
                                <div className="flex items-center justify-between flex-wrap gap-4">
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

                                <div className="pastel-surface-card rounded-[1.5rem] p-4 sm:p-5">
                                    <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#5B6E84] mb-3.5">
                                        Canales oficiales
                                    </p>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                                        {[
                                            {
                                                name: 'Instagram',
                                                sub: '@nathika._',
                                                href: 'https://www.instagram.com/nathika._/',
                                                external: true,
                                            },
                                            {
                                                name: 'TikTok',
                                                sub: '@nathikajaja',
                                                href: 'https://www.tiktok.com/@nathikajaja',
                                                external: true,
                                            },
                                            {
                                                name: 'Facebook',
                                                sub: '/nathmga',
                                                href: 'https://www.facebook.com/nathmga/',
                                                external: true,
                                            },
                                            {
                                                name: 'WhatsApp',
                                                sub: 'Cotizaciones',
                                                href: '#cotizar',
                                                external: false,
                                            },
                                        ].map((social) => (
                                            <a
                                                key={social.name}
                                                href={social.href}
                                                target={social.external ? '_blank' : undefined}
                                                rel={social.external ? 'noopener noreferrer' : undefined}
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
                                                <span className="block text-sm text-[#5E7287] mt-0.5 truncate">
                                                    {social.sub}
                                                </span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FOTO ENTRE SECCIONES: SOBRE MÍ -> MARCAS & MÉTRICAS */}
            <SectionPhotoBreak
                desktopSrc="/influencer/opt/break-paddle-desktop.webp"
                mobileSrc="/influencer/opt/break-paddle-mobile.webp"
                alt="Nathika remando en paddleboard sobre el mar turquesa"
                bgClass="bg-linear-to-b from-[#FAFDFC] via-[#EFFAF8] to-[#EAF8F6]"
                stickerSrc="/influencer/opt/sticker-nathika-barco.webp"
                stickerAlt="Sticker troquelado de Nathika sonriendo en la playa"
            />

            {/* =================================================================
                CARRUSEL DE MARCAS ALIADAS — JUSTO ANTES DE MÉTRICAS
               ================================================================= */}
            <section
                id="marcas"
                aria-label="Marcas con las que he colaborado"
                className="relative py-10 sm:py-14 bg-[#EAF8F6] overflow-hidden"
            >
                <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 mb-7 sm:mb-9">
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={REVEAL_ONCE}
                        transition={{ duration: 0.6, ease: EASE_SOFT }}
                        className="text-center max-w-2xl mx-auto"
                    >
                        <h2 className="text-[2.1rem] sm:text-4xl lg:text-[2.75rem] font-medium text-[#223045] tracking-[-0.025em] leading-[1.08]">
                            Marcas con las que he{' '}
                            <span className="font-pastel-serif italic font-normal text-[#1D8E84] text-[1.12em]">
                                colaborado
                            </span>
                        </h2>
                        <p className="mt-4 text-base sm:text-lg text-[#4E6178] leading-relaxed">
                            La aventura y el acercamiento real con la comunidad se pueden lograr con cualquier tipo de marca — desde hoteles, supermercados y autos hasta moda o tecnología: solo hace falta encontrar la fórmula correcta.
                        </p>
                    </motion.div>
                </div>

                {/* Infinite Smooth GPU Logo Marquee with Soft Pastel Side Fades */}
                <div className="relative w-full overflow-hidden py-2">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 lg:w-40 bg-linear-to-r from-[#EAF8F6] via-[#EAF8F6]/85 to-transparent z-10"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 lg:w-40 bg-linear-to-l from-[#EAF8F6] via-[#EAF8F6]/85 to-transparent z-10"
                    />

                    <div className="nathika-marquee-track">
                        {[0, 1].map((dupIndex) => (
                            <div
                                key={dupIndex}
                                aria-hidden={dupIndex === 1}
                                className="flex items-center gap-5 sm:gap-7 lg:gap-9 pr-5 sm:pr-7 lg:pr-9 shrink-0"
                            >
                                {CLIENT_BRAND_LOGOS.map((brand) => (
                                    <div
                                        key={`${dupIndex}-${brand.name}`}
                                        title={brand.name}
                                        className="w-20 h-20 sm:w-24 sm:h-24 lg:w-26 lg:h-26 rounded-full bg-white p-1.5 shadow-[0_14px_30px_-16px_rgba(29,142,132,0.34)] border border-white shrink-0 transition-transform duration-300 hover:scale-108"
                                    >
                                        <img
                                            src={brand.src}
                                            alt={dupIndex === 0 ? `Logo ${brand.name}` : ''}
                                            width={320}
                                            height={320}
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-cover rounded-full"
                                        />
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* =================================================================
                SECTION 3: MÉTRICAS & AUDIENCIA — PASTEL BENTO STUDIO
               ================================================================= */}
            <section
                id="metricas"
                className="relative py-16 sm:py-24 lg:py-28 bg-linear-to-b from-[#EAF8F6] via-[#EFFAF9] to-[#F4FBFA] overflow-hidden"
            >
                <SubtleHibiscusContour className="absolute -left-14 top-6 w-40 h-40 sm:w-60 sm:h-60 rotate-24 opacity-60" />
                <SubtleHibiscusContour className="absolute -right-16 -bottom-10 w-48 h-48 sm:w-68 sm:h-68 -rotate-18 opacity-65" />

                <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={REVEAL_ONCE}
                        transition={{ duration: 0.65, ease: EASE_SOFT }}
                        className="mb-10 sm:mb-14"
                    >
                        <h2 className="text-[2.6rem] sm:text-5xl lg:text-[3.5rem] font-medium text-[#223045] tracking-[-0.025em] leading-[1.05]">
                            Impacto medible y{' '}
                            <span className="font-pastel-serif italic font-normal text-[#1D8E84] text-[1.12em]">
                                resultados reales
                            </span>
                        </h2>
                    </motion.div>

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
                                    72.6% entre 18 y 44 años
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
                                                    {group.pct}
                                                </span>
                                            </div>
                                            <div className="w-full h-3.5 rounded-full bg-[#E6F4F3] overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: group.width }}
                                                    viewport={{ once: true }}
                                                    transition={{
                                                        duration: 0.85,
                                                        delay: idx * 0.08,
                                                        ease: EASE_SOFT,
                                                    }}
                                                    className={`h-full rounded-full ${group.tier === 'primary'
                                                        ? 'bg-linear-to-r from-[#1D8E84] to-[#3BB6D4]'
                                                        : group.tier === 'secondary'
                                                            ? 'bg-linear-to-r from-[#45B8AE] to-[#6AC4E3]'
                                                            : group.tier === 'mid'
                                                                ? 'bg-linear-to-r from-[#7BD3CB] to-[#98D8EE]'
                                                                : 'bg-[#C4ECE8]'
                                                        }`}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Gender Balance Bar + Primary Language */}
                            <div className="pt-5 border-t border-[#223045]/8 space-y-4">
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between text-sm font-semibold uppercase tracking-[0.12em] text-[#5B6E84] gap-2 flex-wrap">
                                        <span>Balance de género</span>
                                        <span className="text-[#223045] normal-case font-medium text-base">
                                            81.8% Hombres · 18.2% Mujeres
                                        </span>
                                    </div>
                                    <div className="flex h-3.5 w-full rounded-full overflow-hidden gap-1">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: '81.8%' }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.85, ease: EASE_SOFT }}
                                            className="h-full rounded-l-full bg-[#1D8E84]"
                                        />
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: '18.2%' }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.85, delay: 0.1, ease: EASE_SOFT }}
                                            className="h-full rounded-r-full bg-[#87D1E8]"
                                        />
                                    </div>
                                    <div className="flex items-center gap-6 text-sm text-[#4F6278] flex-wrap">
                                        <span className="inline-flex items-center gap-2">
                                            <span className="w-2.5 h-2.5 rounded-full bg-[#1D8E84]" />
                                            Hombres (81.8%)
                                        </span>
                                        <span className="inline-flex items-center gap-2">
                                            <span className="w-2.5 h-2.5 rounded-full bg-[#87D1E8]" />
                                            Mujeres (18.2%)
                                        </span>
                                    </div>
                                </div>

                                <div className="pt-3.5 border-t border-[#223045]/8 flex items-center justify-between gap-2 flex-wrap text-sm">
                                    <span className="font-semibold uppercase tracking-[0.12em] text-[#5B6E84]">
                                        Idioma principal
                                    </span>
                                    <span className="font-medium text-[#223045] text-base">
                                        97.3% Español · 2.2% Inglés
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
                                        31.5% de la audiencia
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
                                    <span className="tabular-nums">68.5%</span>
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
                                            <span className="text-base font-semibold text-[#1D8E84] tabular-nums">
                                                {country.pct}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FOTO ENTRE SECCIONES: MÉTRICAS -> SERVICIOS (motonathikas2 recortada para escritorio y móvil) */}
            <SectionPhotoBreak
                desktopSrc="/influencer/opt/break-moto-desktop.webp"
                mobileSrc="/influencer/opt/break-moto-mobile.webp"
                alt="Nathika sobre cuatrimoto en salinas al atardecer"
                bgClass="bg-linear-to-b from-[#F4FBFA] via-[#F7FCFB] to-[#FAFDFC]"
            />

            {/* =================================================================
                SECTION 4: SERVICIOS 360° — 2-COLUMN EDITORIAL CAPABILITIES
               ================================================================= */}
            <section
                id="servicios"
                className="relative py-16 sm:py-24 lg:py-28 bg-[#FAFDFC] overflow-hidden"
            >
                <SubtleHibiscusContour className="absolute -right-14 top-4 w-44 h-44 sm:w-64 sm:h-64 rotate-15 opacity-60" />
                <SubtleHibiscusContour className="hidden sm:block absolute -left-16 bottom-8 w-52 h-52 -rotate-30 opacity-50" />

                <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={REVEAL_ONCE}
                        transition={{ duration: 0.65, ease: EASE_SOFT }}
                        className="max-w-2xl mb-12 sm:mb-16"
                    >
                        <h2 className="text-[2.6rem] sm:text-5xl lg:text-[3.5rem] font-medium text-[#223045] tracking-[-0.025em] leading-[1.05]">
                            Relájate tú, que yo{' '}
                            <span className="font-pastel-serif italic font-normal text-[#1D8E84] text-[1.12em]">
                                me encargo de todo.
                            </span>
                        </h2>
                        <p className="mt-4 text-base sm:text-lg text-[#52647A] leading-relaxed">
                            Puedes contratar un servicio puntual o delegar la campaña completa de principio a fin.
                        </p>
                    </motion.div>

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
                desktopSrc="/influencer/opt/break-creahub-desktop.webp"
                mobileSrc="/influencer/opt/break-creahub-mobile.webp"
                alt="Nathika como creadora invitada en evento CreaHub"
                bgClass="bg-linear-to-b from-[#FAFDFC] via-[#F4FBFA] to-[#F2FBFA]"
            />

            {/* =================================================================
                SECTION 5: REELS PORTFOLIO + SOFT PASTEL QUOTE FORM
               ================================================================= */}
            <section
                id="reels-carousel"
                className="relative py-16 sm:py-24 lg:py-28 bg-linear-to-b from-[#F2FBFA] via-[#E9F7F6] to-[#F4FBFA] overflow-hidden"
            >
                <SubtleHibiscusContour className="absolute -left-12 top-6 w-40 h-40 sm:w-56 sm:h-56 -rotate-20 opacity-60" />
                <SubtleHibiscusContour className="absolute -right-14 bottom-6 w-48 h-48 sm:w-64 sm:h-64 rotate-30 opacity-65" />

                <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
                    {/* Reels Header + Scroll Controls */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={REVEAL_ONCE}
                        transition={{ duration: 0.65, ease: EASE_SOFT }}
                        className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12"
                    >
                        <div>
                            <h2 className="text-[2.6rem] sm:text-5xl lg:text-[3.5rem] font-medium text-[#223045] tracking-[-0.025em] leading-[1.05]">
                                Reels &amp;{' '}
                                <span className="font-pastel-serif italic font-normal text-[#1D8E84] text-[1.12em]">
                                    narrativa visual
                                </span>
                            </h2>
                            <p className="mt-3 text-base sm:text-lg text-[#52647A]">
                                Los primeros Reels cargan al instante; desliza y toca cualquier tarjeta para reproducirlo mientras los demás se apagan automáticamente.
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
                    </motion.div>

                    {/* Horizontal Hybrid Instagram Reels Gallery (First 2 auto-load on view, rest are zero-weight Click-to-Play facades; playing one unmounts all others) */}
                    <div
                        ref={reelsScrollerRef}
                        className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-6 pastel-scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0"
                    >
                        {PORTFOLIO_REELS.map((reel, idx) => {
                            const isMounted = activeReelIds.includes(reel.id);
                            return (
                                <motion.article
                                    key={reel.id}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={REVEAL_ONCE}
                                    transition={{ duration: 0.52, delay: Math.min(idx, 3) * 0.05, ease: EASE_SOFT }}
                                    className="snap-start shrink-0 w-[290px] sm:w-[312px] flex flex-col gap-3"
                                >
                                    <div className="relative rounded-[2rem] bg-white p-2 shadow-[0_20px_44px_-22px_rgba(29,142,132,0.28)] border border-white">
                                        {/* Exact 9:16 frameless viewport mask: clips Instagram's top header, side black bars, and bottom likes bar */}
                                        <div className="relative w-[274px] h-[486px] sm:w-[296px] sm:h-[526px] rounded-[1.55rem] overflow-hidden bg-linear-to-br from-[#DCF5F2] via-[#EBF9F8] to-[#D6EFFA]">
                                            {isMounted ? (
                                                <>
                                                    <iframe
                                                        src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                                                        title={`Instagram Reel ${reel.index} de @nathika._`}
                                                        loading="lazy"
                                                        scrolling="no"
                                                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                                                        allowFullScreen
                                                        className="absolute left-1/2 -translate-x-1/2 -top-[58px] w-[400px] h-[720px] sm:w-[432px] sm:h-[760px] max-w-none border-0 bg-[#102636]"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => closeReel(reel.id)}
                                                        aria-label={`Cerrar Reel ${reel.index}`}
                                                        title="Cerrar reproductor"
                                                        className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/45 hover:bg-[#1D8E84] text-white backdrop-blur-sm border border-white/25 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                                                    >
                                                        <X size={14} strokeWidth={2.2} />
                                                    </button>
                                                </>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={(e) =>
                                                        activateSingleReel(
                                                            reel.id,
                                                            e.currentTarget.closest('article')
                                                        )
                                                    }
                                                    aria-label={`Reproducir Reel ${reel.index} de @nathika._`}
                                                    className="group relative w-full h-full flex flex-col items-center justify-between p-5 text-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D8E84] focus-visible:ring-inset"
                                                >
                                                    {reel.poster ? (
                                                        <>
                                                            <img
                                                                src={reel.poster}
                                                                alt={`Miniatura Reel ${reel.index} de @nathika._`}
                                                                width={360}
                                                                height={640}
                                                                loading="lazy"
                                                                decoding="async"
                                                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                                                            />
                                                            <div
                                                                aria-hidden="true"
                                                                className="absolute inset-0 bg-linear-to-b from-[#092434]/40 via-[#092434]/15 to-[#092434]/55"
                                                            />
                                                        </>
                                                    ) : (
                                                        <>
                                                            <SubtleHibiscusContour className="pointer-events-none absolute -right-10 -top-10 w-44 h-44 opacity-60 group-hover:rotate-12 transition-transform duration-500" />
                                                            <SubtleHibiscusContour className="pointer-events-none absolute -left-12 -bottom-12 w-48 h-48 rotate-45 opacity-45" />
                                                        </>
                                                    )}

                                                    {/* Top handle strip */}
                                                    <div className="relative z-10 w-full flex items-center justify-between">
                                                        <span
                                                            className={`inline-flex items-center gap-1.5 text-sm font-medium ${reel.poster
                                                                ? 'text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]'
                                                                : 'text-[#156962]'
                                                                }`}
                                                        >
                                                            <Instagram size={15} strokeWidth={1.8} />
                                                            <span>@nathika._</span>
                                                        </span>
                                                        <span
                                                            className={`text-xs font-semibold uppercase tracking-[0.14em] ${reel.poster
                                                                ? 'text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]'
                                                                : 'text-[#5E7287]'
                                                                }`}
                                                        >
                                                            Reel {reel.index}
                                                        </span>
                                                    </div>

                                                    {/* Center Play Trigger */}
                                                    <div className="relative z-10 flex flex-col items-center gap-3">
                                                        <span className="relative w-16 h-16 rounded-full bg-[#1D8E84]/92 group-hover:bg-[#17776E] text-white shadow-[0_18px_36px_-8px_rgba(6,28,36,0.55)] ring-4 ring-white/85 flex items-center justify-center transition-all duration-200 group-hover:scale-108">
                                                            <Play size={24} strokeWidth={1.8} className="fill-white ml-1" />
                                                        </span>
                                                        {!reel.poster && (
                                                            <p className="font-pastel-serif italic text-3xl text-[#223045] leading-none">
                                                                Ver Reel
                                                            </p>
                                                        )}
                                                    </div>

                                                    {/* Bottom subtle cue */}
                                                    <span
                                                        className={`relative z-10 text-xs font-medium px-3 py-1 rounded-full ${reel.poster
                                                            ? 'bg-black/35 text-white backdrop-blur-xs border border-white/20'
                                                            : 'text-[#1D8E84]'
                                                            }`}
                                                    >
                                                        Toca para reproducir
                                                    </span>
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    {/* Clean Link Row Below Card */}
                                    <div className="px-2 flex items-center justify-between gap-2">
                                        <span className="text-sm font-medium text-[#5E7287]">
                                            Reel {reel.index} · Instagram
                                        </span>
                                        <a
                                            href={reel.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-sm font-medium text-[#1D8E84] hover:text-[#156962] transition-colors"
                                        >
                                            <span>Abrir en IG</span>
                                            <ArrowUpRight size={14} strokeWidth={1.8} />
                                        </a>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>

                    {/* =============================================================
                        DIRECT QUOTE MODULE (#cotizar)
                       ============================================================= */}
                    <motion.div
                        id="cotizar"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={REVEAL_ONCE}
                        transition={{ duration: 0.68, ease: EASE_SOFT }}
                        className="mt-16 sm:mt-24 scroll-mt-24 pastel-aqua-card rounded-[2.25rem] p-5 sm:p-8 lg:p-11"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                            {/* Left Info Panel */}
                            <div className="lg:col-span-5 space-y-6">
                                <div className="flex items-center gap-3.5">
                                    <img
                                        src="/influencer/opt/quote-avatar.webp"
                                        alt="Nathika sonriendo"
                                        width={56}
                                        height={56}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm shrink-0"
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
                                            <p className="text-sm text-[#4C6D73]">Instagram · TikTok</p>
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <a
                                                    href="https://www.instagram.com/nathika._/"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="font-medium text-[#223045] hover:text-[#1D8E84] transition-colors"
                                                >
                                                    @nathika._
                                                </a>
                                                <span className="text-[#6B8C90]">·</span>
                                                <a
                                                    href="https://www.tiktok.com/@nathikajaja"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="font-medium text-[#223045] hover:text-[#1D8E84] transition-colors"
                                                >
                                                    @nathikajaja
                                                </a>
                                            </div>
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
                    </motion.div>
                </div>
            </section>

            {/* POSTAL INTERACTIVA ENTRE SECCIONES: REELS Y COTIZADOR -> PREGUNTAS FRECUENTES */}
            <InteractiveMotoPostcard />

            {/* =================================================================
                SECTION 6: PREGUNTAS FRECUENTES — AIRY SPLIT ACCORDION
               ================================================================= */}
            <section
                id="faq"
                className="relative py-16 sm:py-24 lg:py-28 bg-[#FAFDFC] overflow-hidden"
            >
                <SubtleHibiscusContour className="absolute -left-14 bottom-4 w-44 h-44 sm:w-64 sm:h-64 rotate-12 opacity-65" />
                <SubtleHibiscusContour className="absolute -right-12 top-6 w-36 h-36 sm:w-52 sm:h-52 -rotate-24 opacity-55" />

                <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                        {/* Sticky Left Header */}
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={REVEAL_ONCE}
                            transition={{ duration: 0.65, ease: EASE_SOFT }}
                            className="lg:col-span-4 lg:sticky lg:top-28"
                        >
                            <h2 className="text-[2.6rem] sm:text-5xl lg:text-[3.5rem] font-medium text-[#223045] tracking-[-0.025em] leading-[1.05]">
                                Preguntas{' '}
                                <span className="font-pastel-serif italic font-normal text-[#1D8E84] text-[1.12em]">
                                    frecuentes
                                </span>
                            </h2>
                            <p className="mt-4 text-base sm:text-lg text-[#52647A] leading-relaxed">
                                Todo lo esencial sobre tiempos, entregables, contenido y colaboraciones con cualquier tipo de marca nacional e internacional.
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
                        </motion.div>

                        {/* Right Hairline Accordion */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={REVEAL_ONCE}
                            transition={{ duration: 0.68, delay: 0.08, ease: EASE_SOFT }}
                            className="lg:col-span-8"
                        >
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
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* =================================================================
                SECTION 7: SOFT PASTEL FOOTER
               ================================================================= */}
            <footer className="relative w-full py-14 sm:py-16 bg-[#E6F6F4] border-t border-[#1D8E84]/12 text-[#223045] overflow-hidden">
                <SubtleHibiscusContour className="absolute -right-10 -bottom-10 w-36 h-36 sm:w-48 sm:h-48 rotate-18 opacity-50" />

                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={REVEAL_ONCE}
                    transition={{ duration: 0.6, ease: EASE_SOFT }}
                    className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10"
                >
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-[#223045]/10">
                        <div className="text-center md:text-left">
                            <div className="inline-flex items-center gap-2.5">
                                <HibiscusLogoMark className="w-8 h-8" />
                                <p className="font-pastel-serif text-3xl text-[#223045] leading-none">
                                    Nathika<span className="text-[#1D8E84]">.</span>
                                </p>
                            </div>
                            <p className="mt-2 text-sm sm:text-base text-[#52647A]">
                                Lifestyle · Sport · Travelling · Producción 360°
                            </p>
                        </div>

                        {/* Social Buttons */}
                        <div className="flex items-center justify-center gap-2.5 sm:gap-3">
                            <a
                                href="https://www.instagram.com/nathika._/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram @nathika._"
                                className="w-10 h-10 rounded-full bg-white/90 hover:bg-[#1D8E84] border border-[#223045]/10 hover:border-[#1D8E84] text-[#223045] hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
                            >
                                <Instagram size={17} strokeWidth={1.7} />
                            </a>

                            <a
                                href="https://www.tiktok.com/@nathikajaja"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="TikTok @nathikajaja"
                                className="w-10 h-10 rounded-full bg-white/90 hover:bg-[#1D8E84] border border-[#223045]/10 hover:border-[#1D8E84] text-[#223045] hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
                            >
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                                </svg>
                            </a>

                            <a
                                href="https://www.facebook.com/nathmga/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook Nathika"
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
                </motion.div>
            </footer>

            {/* Floating Foreground SVG Hibiscus Quick-Contact Button (WhatsApp size, bottom-right) */}
            <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group flex items-center gap-2.5">
                <span className="pointer-events-none hidden sm:inline-flex items-center px-3.5 py-2 rounded-full bg-white/95 border border-[#BCECE7] text-[#223045] text-sm font-medium shadow-[0_12px_28px_-10px_rgba(22,42,58,0.28)] opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                    Contáctame por WhatsApp
                </span>

                <button
                    type="button"
                    onClick={() => openWhatsAppDirect('Contacto rápido desde el botón flotante')}
                    aria-label="Contactar a Nathika por WhatsApp"
                    className="relative w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-linear-to-br from-[#1D8E84] to-[#17776E] text-white shadow-[0_14px_32px_-8px_rgba(29,142,132,0.62)] ring-4 ring-[#C8F2ED]/85 hover:ring-[#9EE4DD] hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1D8E84]"
                >
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-1 rounded-full bg-[#9EE4DD]/45 animate-ping [animation-duration:3.4s]"
                    />
                    <svg
                        viewBox="0 0 64 64"
                        fill="none"
                        aria-hidden="true"
                        className="relative w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:rotate-12"
                    >
                        <g stroke="#156962" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
                            <path d="M32 32 C26 22, 29 10, 36.5 9.5 C44 9, 44.5 21, 32 32 Z" fill="#FFFFFF" fillOpacity="0.96" />
                            <path d="M32 32 C41.5 27, 54 30.5, 54 38 C54 45.5, 42 44.5, 32 32 Z" fill="#FFFFFF" fillOpacity="0.92" />
                            <path d="M32 32 C37 42, 33.5 54.5, 26 54.5 C18.5 54.5, 19.5 42.5, 32 32 Z" fill="#FFFFFF" fillOpacity="0.96" />
                            <path d="M32 32 C22 36.5, 10 32.5, 10 25.5 C10 18.5, 22 19, 32 32 Z" fill="#FFFFFF" fillOpacity="0.92" />
                            <path d="M32 32 C22.5 25, 17 14, 22.5 10 C28 6, 34 18, 32 32 Z" fill="#FFFFFF" fillOpacity="0.94" />
                            <path d="M32 32 C37 25.5, 41.5 21, 46 16.5" stroke="#156962" strokeWidth="1.8" />
                            <circle cx="47.2" cy="15.3" r="2.3" fill="#87D1E8" stroke="#156962" strokeWidth="1.2" />
                            <circle cx="32" cy="32" r="3.6" fill="#1D8E84" stroke="#FFFFFF" strokeWidth="1.3" />
                        </g>
                    </svg>
                </button>
            </div>
        </div>
    );
}

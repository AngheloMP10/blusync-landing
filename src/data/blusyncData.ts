import {
  BatteryCharging,
  Bluetooth,
  Droplets,
  Layers,
  Recycle,
  Scale,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/** Ruta de assets compatible con la base de GitHub Pages (/blusync-landing/). */
export const asset = (file: string) =>
  `${import.meta.env.BASE_URL}assets/${file}`;

export const NAV_LINKS = [
  { label: "Producto", href: "#producto" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "App IA", href: "#app" },
  { label: "Precios", href: "#precios" },
  { label: "FAQ", href: "#faq" },
];

/** Mensajes prellenados: cada uno dispara una ruta del chatbot (ai_service). */
export const WA_MESSAGES = {
  catalogo:
    "Hola BluSync, vengo de la web. ¿Qué productos tienen y cuáles son sus precios?",
  reservar:
    "Hola, quiero reservar el Kit BluSync a precio de preventa (S/ 219). ¿Cómo pago?",
  brochure:
    "Hola, vengo de la web. Envíame el brochure o catálogo de BluSync en PDF.",
  ubicacion: "Hola, ¿cuál es su dirección? Mándame la ubicación.",
  cuerpoExtra:
    "Hola, vengo de la web. Quiero un cuerpo de botella adicional (S/ 59). ¿Qué materiales hay?",
  premium:
    "Hola, vengo de la web. Quiero información sobre la suscripción App Premium.",
} as const;

export const PROBLEMS = [
  {
    title: "Registro manual = abandono",
    text: "Las apps tradicionales exigen anotar cada vaso. A las dos semanas, el hábito se rompe.",
  },
  {
    title: "Botellas unibody con electrónica",
    text: "Al lavarlas o mojarlas, el riesgo de filtración eléctrica daña el sensor y acorta la vida útil.",
  },
];

export const SOLUTIONS = [
  {
    title: "Hidratación pasiva",
    text: "Bebes con normalidad: la celda de carga mide por diferencia de peso, sin registrar nada.",
  },
  {
    title: "Arquitectura modular",
    text: "La electrónica vive en una base desmontable que nunca toca el agua.",
  },
];

export interface Spec {
  icon: LucideIcon;
  title: string;
  text: string;
}
export interface ModuleInfo {
  label: string;
  zone: string;
  intro: string;
  specs: Spec[];
}

export const MODULES: Record<"puck" | "envase", ModuleInfo> = {
  puck: {
    label: 'Base Inteligente "Puck"',
    zone: "Zona Seca",
    intro: "Base desmontable con toda la electrónica, aislada del líquido.",
    specs: [
      {
        icon: Scale,
        title: "Celda de carga externa",
        text: "Mide el peso desde fuera, sin contacto con el agua.",
      },
      {
        icon: Bluetooth,
        title: "Bluetooth BLE",
        text: "Sincronización en tiempo real con tu smartphone.",
      },
      {
        icon: BatteryCharging,
        title: "Batería recargable + USB-C",
        text: "Puerto USB-C con protección IP67.",
      },
      {
        icon: ShieldCheck,
        title: "Silicona técnica",
        text: "Recubrimiento que protege la base de golpes y salpicaduras.",
      },
    ],
  },
  envase: {
    label: "Envase Intercambiable",
    zone: "Zona Húmeda",
    intro: "El cuerpo de la botella: lo que toca el agua y se lava sin miedo.",
    specs: [
      {
        icon: Layers,
        title: "Tres materiales a elegir",
        text: "Acero inoxidable, vidrio borosilicato o Tritan.",
      },
      {
        icon: Recycle,
        title: "Acero reciclado",
        text: "Opción de acero inoxidable reciclado, más sostenible.",
      },
      {
        icon: Droplets,
        title: "Apto para lavavajillas",
        text: "Sin electrónica adentro, se lava como cualquier envase.",
      },
    ],
  },
};

export const STEPS = [
  {
    title: "Acopla y llena",
    text: "Conecta el envase a la base Puck y llénalo con agua.",
  },
  {
    title: "Bebe con normalidad",
    text: "La celda de carga calcula la diferencia de peso (1 g ≈ 1 ml) en cada sorbo.",
  },
  {
    title: "Sincroniza y recibe guía",
    text: "Los datos viajan por Bluetooth en tiempo real y el Coach IA te orienta.",
  },
];

export interface Plan {
  id: string;
  name: string;
  price: string;
  oldPrice?: string;
  period?: string;
  badge?: string;
  features: string[];
  cta: string;
  message: string;
  highlight?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "kit",
    name: "Kit Preventa Early Adopter",
    price: "S/ 219",
    oldPrice: "S/ 269",
    badge: "Preventa",
    features: [
      "Base inteligente Puck",
      "Cuerpo de botella",
      "Acceso a la app BluSync",
      "Precio especial de lanzamiento",
    ],
    cta: "Reservar kit",
    message: WA_MESSAGES.reservar,
    highlight: true,
  },
  {
    id: "cuerpo",
    name: "Cuerpo de botella adicional",
    price: "S/ 59",
    features: [
      "Acero reciclado, vidrio o Tritan",
      "Compatible con la base Puck",
      "Apto para lavavajillas",
    ],
    cta: "Consultar",
    message: WA_MESSAGES.cuerpoExtra,
  },
  {
    id: "premium",
    name: "Suscripción App Premium",
    price: "S/ 9.90",
    period: "/mes · o S/ 79/año",
    features: [
      "Coach IA predictivo",
      "Recomendaciones según tus horarios",
      "Sin alarmas invasivas",
    ],
    cta: "Más información",
    message: WA_MESSAGES.premium,
  },
];

export const FAQS = [
  {
    q: "¿Cómo se lava sin dañar la electrónica?",
    a: "La electrónica está en la base Puck, que se desmonta. El envase (Zona Húmeda) es apto para lavavajillas y la base tiene USB-C IP67 y recubrimiento de silicona técnica.",
  },
  {
    q: "¿Cómo mide sin tocar el agua?",
    a: "Una celda de carga externa, ubicada en la base, mide el peso del envase. La diferencia entre lecturas equivale al agua que bebiste (1 g ≈ 1 ml).",
  },
  {
    q: "¿Cómo se carga y cuánto dura la batería?",
    a: "La base tiene batería recargable y se carga por USB-C. Para el dato exacto de autonomía, consúltalo con nuestro asistente en WhatsApp.",
  },
  {
    q: "¿Qué diferencia hay entre la app gratuita y la Premium?",
    a: "La app gratuita te permite hacer seguimiento de tu hidratación. Premium (S/ 9.90/mes o S/ 79/año) añade el Coach IA predictivo que se adapta a tus horarios.",
  },
];

import type { LucideIcon } from "lucide-react";
import { Sparkles, Shirt, Factory, Building2, Crown, BarChart3, Globe } from "lucide-react";
import type { Locale } from "@/config/brand";

export type PersonalizedToolId =
  "inspiration" | "product" | "production" | "suppliers" | "brand" | "business" | "website";

export interface PersonalizedToolItem {
  id: PersonalizedToolId;
  icon: LucideIcon;
  label: {
    en: string;
    es: string;
  };
  description: {
    en: string;
    es: string;
  };
}

export const PERSONALIZED_TOOLS: PersonalizedToolItem[] = [
  {
    id: "inspiration",
    icon: Sparkles,
    label: {
      en: "Inspiration",
      es: "Inspiración",
    },
    description: {
      en: "Visual research, moodboards & aesthetic references",
      es: "Investigación visual, moodboards y referencias estéticas",
    },
  },
  {
    id: "product",
    icon: Shirt,
    label: {
      en: "Product",
      es: "Producto",
    },
    description: {
      en: "Garment specs, tech packs & pattern development",
      es: "Fichas técnicas, patronaje y especificación de prendas",
    },
  },
  {
    id: "production",
    icon: Factory,
    label: {
      en: "Production",
      es: "Producción",
    },
    description: {
      en: "Manufacturing batches, lead times & quality control",
      es: "Tiradas de confección, plazos de entrega y control de calidad",
    },
  },
  {
    id: "suppliers",
    icon: Building2,
    label: {
      en: "Suppliers",
      es: "Proveedores",
    },
    description: {
      en: "Fabric mills, trim vendors & verified workshops",
      es: "Hilaturas, fornituras y talleres verificados",
    },
  },
  {
    id: "brand",
    icon: Crown,
    label: {
      en: "Brand",
      es: "Marca",
    },
    description: {
      en: "Identity, storytelling, positioning & DNA",
      es: "Identidad, narrativa, posicionamiento y ADN de marca",
    },
  },
  {
    id: "business",
    icon: BarChart3,
    label: {
      en: "Business",
      es: "Negocio",
    },
    description: {
      en: "Cost margins, pricing strategy & financial models",
      es: "Márgenes de coste, estrategia de precios y viabilidad",
    },
  },
  {
    id: "website",
    icon: Globe,
    label: {
      en: "Website",
      es: "Web",
    },
    description: {
      en: "E-commerce architecture, launch pages & digital storefront",
      es: "Arquitectura e-commerce, páginas de lanzamiento y tienda online",
    },
  },
];

export interface PersonalizedProject {
  id: string;
  name: string;
  code: string;
  active?: boolean;
}

export const INITIAL_PROJECTS: PersonalizedProject[] = [
  { id: "my-brand", name: "My Brand", code: "MB-01", active: true },
  { id: "collection-01", name: "Collection 01", code: "C1-SS26" },
];

import type { LucideIcon } from "lucide-react";
import { Sparkles, Building2, Factory, Globe } from "lucide-react";

export type PersonalizedToolId =
  "inspiration" | "suppliers" | "production" | "website" | "product" | "brand" | "business";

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

// V1 Interface: Only Inspiration, Suppliers, Production, and Website are visible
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

export interface PersonalizedFolder {
  id: string;
  projectId: string;
  name: string;
  createdAt?: string;
}

export interface PersonalizedChat {
  id: string;
  projectId: string;
  folderId?: string | null;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export interface PersonalizedProject {
  id: string;
  name: string;
  code?: string;
  createdAt?: string;
}

export const INITIAL_PROJECTS: PersonalizedProject[] = [
  { id: "my-brand", name: "My Brand", code: "MB-01" },
  { id: "summer-collection", name: "Summer Drop", code: "SD-02" },
];

export const INITIAL_FOLDERS: PersonalizedFolder[] = [
  {
    id: "folder-drop-1",
    projectId: "my-brand",
    name: "Summer Drop",
    createdAt: new Date().toISOString(),
  },
];

export const INITIAL_CHATS: PersonalizedChat[] = [
  {
    id: "chat-mb-1",
    projectId: "my-brand",
    folderId: "folder-drop-1",
    title: "First ideas",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "chat-mb-2",
    projectId: "my-brand",
    folderId: null,
    title: "New collection",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "chat-sd-1",
    projectId: "summer-collection",
    folderId: null,
    title: "Drop concepts",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

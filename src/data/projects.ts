import type { ImageMetadata } from "astro";

import office1 from "../assets/office/office1.webp";
import office2 from "../assets/office/office2.webp";
import office3 from "../assets/office/office3.webp";
import office4 from "../assets/office/office4.webp";
import office6 from "../assets/office/office6.webp";
import office7 from "../assets/office/office7.webp";

import client1_1 from "../assets/client1/client1_1.webp";
import client1_2 from "../assets/client1/client1_2.webp";
import client1_3 from "../assets/client1/client1_3.webp";
import client1_4 from "../assets/client1/client1_4.webp";

export interface Project {
  id: string;
  title: string;
  category: string;
  categoryColor: string;
  location: string;
  year: string;
  description: string;
  details: string;
  tags: string[];
  image: ImageMetadata;
  gallery: ImageMetadata[];
  area: string;
  duration: string;
}

export const colorMap: Record<string, { badge: string; dot: string }> = {
  emerald: { badge: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "bg-emerald-500" },
  blue:    { badge: "bg-slate-100 text-slate-700 border-slate-300",        dot: "bg-slate-500"   },
  amber:   { badge: "bg-amber-50 text-amber-700 border-amber-200",       dot: "bg-amber-500"   },
  purple:  { badge: "bg-purple-50 text-purple-700 border-purple-200",    dot: "bg-purple-500"  },
};

export const projects: Project[] = [
  {
    id: "oficina-comercial",
    title: "Ampliación y Remodelación – Oficinas Comerciales",
    category: "Comercial",
    categoryColor: "blue",
    location: "Quito, Ecuador",
    year: "2024",
    description:
      "Ampliamos y remodelamos integralmente unas oficinas comerciales: nueva distribución de espacios, acabados modernos y reestructuración completa de la instalación eléctrica.",
    details:
      "Un espacio de trabajo que necesitaba una segunda vida. Intervinimos el inmueble desde su estructura funcional: ampliamos los ambientes existentes, rediseñamos la distribución para optimizar el flujo de trabajo y renovamos los acabados para proyectar una imagen corporativa sólida. De forma paralela, reestructuramos por completo la instalación eléctrica — retirando el cableado obsoleto, redimensionando los tableros de distribución y trazando nuevos circuitos que cumplen con las normativas vigentes. El resultado: oficinas modernas, seguras y listas para operar al máximo rendimiento.",
    tags: ["Remodelación", "Ampliación", "Instalación Eléctrica", "Oficinas"],
    image: office1,
    gallery: [office1, office2, office3, office4, office6, office7],
    area: "320 m²",
    duration: "30 días",
  },
  {
    id: "proyecto-residencial-cliente1",
    title: "Construcción de Media Agua – Vivienda Residencial",
    category: "Residencial",
    categoryColor: "emerald",
    location: "Quito, Ecuador",
    year: "2024",
    description:
      "Construimos una media agua desde cero: estructura completa, cubierta y división interior de ambientes con tabiquería en gypsum para un acabado limpio y funcional.",
    details:
      "Proyecto residencial ejecutado de principio a fin. Levantamos la estructura de la media agua sobre una base sólida, instalamos la cubierta y organizamos el espacio interior mediante divisiones en gypsum — un sistema ligero, preciso y de excelente terminación que permite definir ambientes sin comprometer la amplitud. Cada etapa fue planificada para garantizar solidez estructural, buena distribución de los espacios y un resultado final que supera las expectativas del cliente. La vivienda quedó completamente estructurada y lista para los acabados definitivos.",
    tags: ["Construcción", "Media Agua", "Gypsum", "Residencial"],
    image: client1_1,
    gallery: [client1_1, client1_2, client1_3, client1_4],
    area: "210 m²",
    duration: "21 días",
  },
];

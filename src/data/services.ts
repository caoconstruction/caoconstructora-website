import type { ImageMetadata } from "astro";

import ImgDiagram      from "../assets/diagram.jpg";
import ImgBuilding     from "../assets/building.jpg";
import ImgBuilding2    from "../assets/building2.jpg";
import ImgBuilding3    from "../assets/bulding 3.jpg";
import ImgElectric     from "../assets/electric-installation.jpg";
import ImgCamera       from "../assets/camera-installation.jpg";
import ImgVentilation  from "../assets/ventilation-installation.jpg";
import ImgBath         from "../assets/bath-installation.jpg";
import ImgRemodeling   from "../assets/remodeling.jpg";
import ImgRemodeling2  from "../assets/remodeling-2.jpg";
import ImgRemodeling3  from "../assets/remodeling-3.jpg";
import ImgExcavator    from "../assets/excavator.jpg";
import ImgExcavator2   from "../assets/excavator-2.jpg";
import ImgGround       from "../assets/ground.jpg";
import ImgGround2      from "../assets/ground-2.jpg";
import ImgHousewarming from "../assets/housewarming.jpg";

export interface Service {
  title: string;
  description: string;
  images: ImageMetadata[];
  icon: string;
}

export const services: Service[] = [
  {
    title: "Diseño y planificacion",
    description:
      "Ofrecemos diseño arquitectonico, estudios de suelo y viabilidad para garantizar el éxito de tu proyecto.",
    images: [ImgDiagram, ImgBuilding, ImgBuilding2],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>`,
  },
  {
    title: "Construcción",
    description:
      "Construimos tu proyecto con materiales de alta calidad y mano de obra especializada, cumpliendo con los más altos estándares de seguridad.",
    images: [ImgBuilding2, ImgBuilding3, ImgBuilding],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
  },
  {
    title: "Instalaciones Técnicas",
    description:
      "Realizamos instalaciones eléctricas, sanitarias, de climatización y sistemas de seguridad con la máxima eficiencia y cumplimiento normativo.",
    images: [ImgElectric, ImgCamera, ImgVentilation, ImgBath],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
  },
  {
    title: "Remodelaciones y Mantenimiento",
    description:
      "Renovamos y mantenemos tu propiedad para preservar su valor y funcionalidad a lo largo del tiempo.",
    images: [ImgRemodeling, ImgRemodeling2, ImgRemodeling3, ImgHousewarming],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>`,
  },
  {
    title: "Movimientos de Tierra y Preparación de Sitio",
    description:
      "Realizamos excavaciones, nivelaciones y preparación del terreno para asegurar una base sólida y estable para tu proyecto.",
    images: [ImgExcavator, ImgGround, ImgExcavator2, ImgGround2],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"/></svg>`,
  },
  {
    title: 'Proyecto "Llave en Mano"',
    description:
      "Nos encargamos de todo el proceso, desde el diseño hasta la entrega final, para que puedas disfrutar de tu proyecto sin preocupaciones.",
    images: [ImgHousewarming, ImgBuilding, ImgRemodeling],
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/></svg>`,
  },
];

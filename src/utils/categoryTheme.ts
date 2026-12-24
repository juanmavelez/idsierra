import {
  Building2,
  Cloud,
  Cpu,
  Globe,
  HardDrive,
  Headset,
  Laptop,
  Monitor,
  Wifi,
  type LucideIcon,
} from 'lucide-react';
import type { BlogArticle, ServiceItem } from '../types/site';

interface CategoryTheme {
  tile: string;
  label: string;
}

export function getServiceCategoryTheme(category: ServiceItem['category']): CategoryTheme {
  switch (category) {
    case 'Reparación':
      return { tile: 'bg-[#047857]', label: 'text-[#065F46]' };
    case 'Equipos':
      return { tile: 'bg-[#0F766E]', label: 'text-[#115E59]' };
    case 'Empresas':
      return { tile: 'bg-[#2563EB]', label: 'text-[#1D4ED8]' };
    case 'Redes y seguridad':
      return { tile: 'bg-[#0369A1]', label: 'text-[#075985]' };
    case 'Datos y nube':
      return { tile: 'bg-[#0F172A]', label: 'text-[#0F172A]' };
  }
}

const SERVICE_ICONS: Record<string, LucideIcon> = {
  'reparacion-mantenimiento': Laptop,
  'soporte-in-situ-remoto': Headset,
  'igualas-mantenimiento': Building2,
  'redes-cableado-estructurado': Wifi,
  'internet-comunicaciones': Globe,
  'nube-copias-seguridad': Cloud,
  'venta-asesoramiento-equipos': Monitor,
  'equipos-reacondicionados-montaje-medida': Cpu,
  'recuperacion-avanzada-datos': HardDrive,
};

export function getServiceIcon(serviceId: string): LucideIcon {
  return SERVICE_ICONS[serviceId] ?? Laptop;
}

export function getBlogTopicTextClass(topic: BlogArticle['topic']): string {
  switch (topic) {
    case 'Hardware':
      return 'text-[#1D4ED8]';
    case 'Redes Wi-Fi':
      return 'text-[#075985]';
    case 'Seguridad':
      return 'text-[#047857]';
    case 'Windows':
      return 'text-[#0F172A]';
    case 'Mantenimiento':
      return 'text-[#115E59]';
  }
}

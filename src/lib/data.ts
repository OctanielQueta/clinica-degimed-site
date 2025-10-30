import { Stethoscope, HeartPulse, Microscope, Syringe, Brain, Bone, Baby, Users, Pill } from 'lucide-react';

export const services = [
  { id: 'general_practice', icon: Stethoscope },
  { id: 'cardiology', icon: HeartPulse },
  { id: 'laboratory', icon: Microscope },
  { id: 'vaccination', icon: Syringe },
  { id: 'neurology', icon: Brain },
  { id: 'orthopedics', icon: Bone },
  { id: 'pediatrics', icon: Baby },
  { id: 'family_health', icon: Users },
  { id: 'pharmacy', icon: Pill },
];

export const team = [
  { id: 1, name: 'Dr. Ana Silva', specialtyKey: 'cardiology', imageId: 'team-member-1' },
  { id: 2, name: 'Dr. João Costa', specialtyKey: 'general_practice', imageId: 'team-member-2' },
  { id: 3, name: 'Dr. Sofia Mendes', specialtyKey: 'pediatrics', imageId: 'team-member-3' },
  { id: 4, name: 'Dr. Carlos Pereira', specialtyKey: 'orthopedics', imageId: 'team-member-4' },
];

export const blogPosts: { id: number, slug: string, imageId: string, title_en: string, summary_en: string, content_en: string, title_pt: string, summary_pt: string, content_pt: string }[] = [];


export const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
];

export function getServiceInfo(id: string, dict: any) {
    const serviceKey = id as keyof typeof serviceIdToTranslationKey;
    const translationKeys = serviceIdToTranslationKey[serviceKey] || { title: 'Unknown Service', description: '' };
    return {
      title: dict.services[translationKeys.title] || 'Unknown Service',
      description: dict.services[translationKeys.description] || ''
    };
}

const serviceIdToTranslationKey = {
  'general_practice': { title: 'general_practice_title', description: 'general_practice_desc' },
  'cardiology': { title: 'cardiology_title', description: 'cardiology_desc' },
  'laboratory': { title: 'laboratory_title', description: 'laboratory_desc' },
  'vaccination': { title: 'vaccination_title', description: 'vaccination_desc' },
  'neurology': { title: 'neurology_title', description: 'neurology_desc' },
  'orthopedics': { title: 'orthopedics_title', description: 'orthopedics_desc' },
  'pediatrics': { title: 'pediatrics_title', description: 'pediatrics_desc' },
  'family_health': { title: 'family_health_title', description: 'family_health_desc' },
  'pharmacy': { title: 'pharmacy_title', description: 'pharmacy_desc' },
};

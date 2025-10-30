import { Stethoscope, HeartPulse, Microscope, Syringe, Brain, Bone, Baby, Users, Pill } from 'lucide-react';

export const services = [
  { id: 'general_practice', icon: Stethoscope, slug: 'general-practice' },
  { id: 'cardiology', icon: HeartPulse, slug: 'cardiology' },
  { id: 'laboratory', icon: Microscope, slug: 'laboratory' },
  { id: 'vaccination', icon: Syringe, slug: 'vaccination' },
  { id: 'neurology', icon: Brain, slug: 'neurology' },
  { id: 'orthopedics', icon: Bone, slug: 'orthopedics' },
  { id: 'pediatrics', icon: Baby, slug: 'pediatrics' },
  { id: 'family_health', icon: Users, slug: 'family-health' },
  { id: 'pharmacy', icon: Pill, slug: 'pharmacy' },
];

export const team = [
  { id: 1, name: 'Dr. Octávio Queta', specialtyKey: 'cardiology', imageId: 'team-member-1' },
  { id: 2, name: 'Dra. Nirina Kumiku', specialtyKey: 'general_practice', imageId: 'team-member-2' },
  { id: 3, name: 'Dra. Teresa Amaro', specialtyKey: 'pediatrics', imageId: 'team-member-3' },
  { id: 4, name: 'Dr. Aiuka Machado', specialtyKey: 'orthopedics', imageId: 'team-member-4' },
];

export const blogPosts = [];

export const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
];

export function getServiceInfo(id: string, dict: any) {
    const serviceKey = id as keyof typeof serviceIdToTranslationKey;
    const translationKeys = serviceIdToTranslationKey[serviceKey] || { title: 'Unknown Service', description: '', long_description: '' };
    return {
      title: dict.services_data[translationKeys.title] || 'Unknown Service',
      description: dict.services_data[translationKeys.description] || '',
      long_description: dict.services_data[translationKeys.long_description] || ''
    };
}

const serviceIdToTranslationKey = {
  'general_practice': { title: 'general_practice_title', description: 'general_practice_desc', long_description: 'general_practice_long_desc' },
  'cardiology': { title: 'cardiology_title', description: 'cardiology_desc', long_description: 'cardiology_long_desc' },
  'laboratory': { title: 'laboratory_title', description: 'laboratory_desc', long_description: 'laboratory_long_desc' },
  'vaccination': { title: 'vaccination_title', description: 'vaccination_desc', long_description: 'vaccination_long_desc' },
  'neurology': { title: 'neurology_title', description: 'neurology_desc', long_description: 'neurology_long_desc' },
  'orthopedics': { title: 'orthopedics_title', description: 'orthopedics_desc', long_description: 'orthopedics_long_desc' },
  'pediatrics': { title: 'pediatrics_title', description: 'pediatrics_desc', long_description: 'pediatrics_long_desc' },
  'family_health': { title: 'family_health_title', description: 'family_health_desc', long_description: 'family_health_long_desc' },
  'pharmacy': { title: 'pharmacy_title', description: 'pharmacy_desc', long_description: 'pharmacy_long_desc' },
};

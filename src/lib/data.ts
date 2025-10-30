import { Stethoscope, HeartPulse, Microscope, Syringe, Brain, Bone, Baby, Users, Pill } from 'lucide-react';

export const services = [
  { id: 'general-practice', icon: Stethoscope },
  { id: 'cardiology', icon: HeartPulse },
  { id: 'laboratory', icon: Microscope },
  { id: 'vaccination', icon: Syringe },
  { id: 'neurology', icon: Brain },
  { id: 'orthopedics', icon: Bone },
  { id: 'pediatrics', icon: Baby },
  { id: 'family-health', icon: Users },
  { id: 'pharmacy', icon: Pill },
];

export const team = [
  { id: 1, name: 'Dr. Ana Silva', specialty: 'Cardiology', imageId: 'team-member-1' },
  { id: 2, name: 'Dr. João Costa', specialty: 'General Practice', imageId: 'team-member-2' },
  { id: 3, name: 'Dr. Sofia Mendes', specialty: 'Pediatrics', imageId: 'team-member-3' },
  { id: 4, name: 'Dr. Carlos Pereira', specialty: 'Orthopedics', imageId: 'team-member-4' },
];

export const blogPosts = [
  { id: 1, slug: 'healthy-eating-tips', title: '10 Tips for a Healthier Diet', summary: 'Discover simple changes you can make to your diet to improve your overall health and well-being.', imageId: 'blog-post-1' },
  { id: 2, slug: 'importance-of-exercise', title: 'The Importance of Regular Exercise', summary: 'Learn about the benefits of physical activity for your body and mind, and how to get started.', imageId: 'blog-post-2' },
  { id: 3, slug: 'managing-stress', title: 'Managing Stress in a Hectic World', summary: 'Find effective strategies for coping with stress and improving your mental resilience.', imageId: 'blog-post-3' },
];

export const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
];

export function getServiceInfo(id: string, dict: any) {
    const serviceDict = {
      'general-practice': { title: dict.services.general_practice_title, description: dict.services.general_practice_desc },
      'cardiology': { title: dict.services.cardiology_title, description: dict.services.cardiology_desc },
      'laboratory': { title: dict.services.laboratory_title, description: dict.services.laboratory_desc },
      'vaccination': { title: dict.services.vaccination_title, description: dict.services.vaccination_desc },
      'neurology': { title: dict.services.neurology_title, description: dict.services.neurology_desc },
      'orthopedics': { title: dict.services.orthopedics_title, description: dict.services.orthopedics_desc },
      'pediatrics': { title: dict.services.pediatrics_title, description: dict.services.pediatrics_desc },
      'family-health': { title: dict.services.family_health_title, description: dict.services.family_health_desc },
      'pharmacy': { title: dict.services.pharmacy_title, description: dict.services.pharmacy_desc },
    };
    // @ts-ignore
    return serviceDict[id] || { title: 'Unknown Service', description: '' };
}

// Augmenting dictionaries to include service details
const augmentDictionaries = (dict: any) => {
    if (dict.header.home === 'Home') { // English
        dict.services = {
            ...dict.services,
            general_practice_title: 'General Practice',
            general_practice_desc: 'Comprehensive primary care for all ages.',
            cardiology_title: 'Cardiology',
            cardiology_desc: 'Specialized care for heart conditions.',
            laboratory_title: 'Laboratory',
            laboratory_desc: 'Accurate and fast clinical analysis.',
            vaccination_title: 'Vaccination',
            vaccination_desc: 'Immunization services for all ages.',
            neurology_title: 'Neurology',
            neurology_desc: 'Diagnosis and treatment of nervous system disorders.',
            orthopedics_title: 'Orthopedics',
            orthopedics_desc: 'Care for bones, joints, and muscles.',
            pediatrics_title: 'Pediatrics',
            pediatrics_desc: 'Specialized medical care for children.',
            family_health_title: 'Family Health',
            family_health_desc: 'Continuous healthcare for the entire family.',
            pharmacy_title: 'Pharmacy',
            pharmacy_desc: 'On-site pharmacy for your convenience.',
        }
    } else { // Portuguese
         dict.services = {
            ...dict.services,
            general_practice_title: 'Clínica Geral',
            general_practice_desc: 'Cuidados de saúde primários para todas as idades.',
            cardiology_title: 'Cardiologia',
            cardiology_desc: 'Cuidado especializado para doenças do coração.',
            laboratory_title: 'Laboratório',
            laboratory_desc: 'Análises clínicas precisas e rápidas.',
            vaccination_title: 'Vacinação',
            vaccination_desc: 'Serviços de imunização para todas as idades.',
            neurology_title: 'Neurologia',
            neurology_desc: 'Diagnóstico e tratamento de doenças do sistema nervoso.',
            orthopedics_title: 'Ortopedia',
            orthopedics_desc: 'Cuidado para ossos, articulações e músculos.',
            pediatrics_title: 'Pediatria',
            pediatrics_desc: 'Cuidado médico especializado para crianças.',
            family_health_title: 'Saúde Familiar',
            family_health_desc: 'Cuidados de saúde contínuos para toda a família.',
            pharmacy_title: 'Farmácia',
            pharmacy_desc: 'Farmácia no local para sua conveniência.',
        }
    }
    return dict;
}

// This should be done where you fetch the dictionary
// Example: getDictionary = async (locale) => augmentDictionaries(await dictionaries[locale]())
// I'll apply this logic in the layout and pages.

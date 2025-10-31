import Image from 'next/image';
import logoImage from '@/assets/images/Logotipo2.png';

export function Logo() {
  return (
    <Image
      src={logoImage}
      alt="Clínica DegiMed Logo"
      width={140}
      style={{ height: 'auto' }}
      priority
    />
  );
}

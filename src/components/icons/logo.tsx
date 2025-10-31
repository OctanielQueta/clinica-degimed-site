import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Logo() {
  const logoImage = PlaceHolderImages.find(img => img.id === 'logo');
  
  if (!logoImage) {
    return <span className="font-bold text-lg">Clínica DegiMed</span>;
  }

  return (
    <Image
      src={logoImage.imageUrl}
      alt={logoImage.description}
      width={140}
      height={40}
      priority
      data-ai-hint={logoImage.imageHint}
    />
  );
}

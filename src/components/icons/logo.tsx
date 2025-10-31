import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Logo() {
  const logoImage = PlaceHolderImages.find(img => img.id === 'logo');

  if (logoImage) {
    return (
      <div className="relative w-36 h-10">
        <Image
          src={logoImage.imageUrl}
          alt="Clínica DegiMed Logo"
          fill
          className="object-contain"
          data-ai-hint={logoImage.imageHint}
          priority
        />
      </div>
    );
  }

  return <span className="font-bold text-lg">Clínica DegiMed</span>;
}

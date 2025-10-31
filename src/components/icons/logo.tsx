import Image from 'next/image';

export function Logo() {
  return (
    <div className="relative w-36 h-10">
      <Image
        src="/images/Logotipo2.png"
        alt="Clínica DegiMed Logo"
        fill
        className="object-contain"
        data-ai-hint="clinic logo"
        priority
      />
    </div>
  );
}

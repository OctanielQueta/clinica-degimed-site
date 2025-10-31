import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="/images/Logotipo2.png"
      alt="Clínica DegiMed Logo"
      width={144}
      height={40}
      className="object-contain"
      data-ai-hint="clinic logo"
      unoptimized
    />
  );
}

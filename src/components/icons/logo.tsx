import Image from 'next/image';

export function Logo() {
  return (
    <div className="relative" style={{ width: '144px', height: '40px' }}>
      <Image
        src="/images/Logotipo2.png"
        alt="Clínica DegiMed Logo"
        width={144}
        height={40}
        className="object-contain"
        data-ai-hint="clinic logo"
      />
    </div>
  );
}

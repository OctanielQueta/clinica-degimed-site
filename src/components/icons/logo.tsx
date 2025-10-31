import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="https://picsum.photos/seed/clinica-logo/140/35"
      alt="Clínica DegiMed Logo"
      width={140}
      height={35}
      style={{ height: 'auto' }}
    />
  );
}

import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="/images/logo.png"
      alt="Clínica DegiMed Logo"
      width={140}
      height={40}
      priority
    />
  );
}

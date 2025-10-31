import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="/images/logo.png" // If your filename is different, please tell me!
      alt="DigiHealth Clinic Logo"
      width={140}
      height={40}
      priority
    />
  );
}

import { Stethoscope } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2" aria-label="Clínica DegiMed">
      <Stethoscope className="h-8 w-8 text-primary" />
      <span className="font-semibold text-lg">Clínica DegiMed</span>
    </div>
  );
}

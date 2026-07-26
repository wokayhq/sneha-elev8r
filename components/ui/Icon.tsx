import {
  Clock,
  Headset,
  Users,
  Building2,
  Package,
  ClipboardCheck,
  Wrench,
  Siren,
  TrendingUp,
  ShieldCheck,
  FileText,
  Handshake,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  clock: Clock,
  headset: Headset,
  users: Users,
  building: Building2,
  package: Package,
  clipboard: ClipboardCheck,
  wrench: Wrench,
  siren: Siren,
  trending: TrendingUp,
  shield: ShieldCheck,
  file: FileText,
  handshake: Handshake,
};

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = map[name] ?? Wrench;
  return <Cmp className={className} strokeWidth={1.6} aria-hidden="true" />;
}

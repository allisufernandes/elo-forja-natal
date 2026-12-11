import {
  Award, BadgeCheck, Building2, ChartColumnIncreasing, ClipboardCheck, Clock3, FileText, Flame,
  GraduationCap, HardHat, Leaf, Link2, Map, MapPin, MessagesSquare, MonitorSmartphone, Route,
  Search, SearchCheck, ShieldCheck, Target, TrendingUp, Users, Workflow, type LucideIcon,
} from 'lucide-react';

const ICONS = {
  award: Award, badge: BadgeCheck, building: Building2, chart: ChartColumnIncreasing, clipboard: ClipboardCheck,
  clock: Clock3, file: FileText, flame: Flame, graduation: GraduationCap, hardhat: HardHat, leaf: Leaf,
  link: Link2, map: Map, pin: MapPin, chat: MessagesSquare, monitor: MonitorSmartphone, route: Route,
  search: Search, searchCheck: SearchCheck, shield: ShieldCheck, target: Target, trend: TrendingUp,
  users: Users, flow: Workflow,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 22, className, stroke = 1.6 }: { name: IconName; size?: number; className?: string; stroke?: number }) {
  const C = ICONS[name];
  return <C className={className} size={size} strokeWidth={stroke} aria-hidden="true" />;
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path fill="currentColor" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 6.9L3 29l6.5-2c1.9 1 4.1 1.6 6.5 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.3c-2.1 0-4.1-.6-5.8-1.7l-.4-.3-3.9 1.2 1.3-3.7-.3-.4c-1.2-1.8-1.8-3.8-1.8-5.9C5.1 10 10 5.2 16 5.2S26.9 10 26.9 15.8 22 26.3 16 26.3zm6-7.8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2s0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.7 1.2 3.1 1.4 3.4c.2.2 2.3 3.5 5.6 4.9.8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

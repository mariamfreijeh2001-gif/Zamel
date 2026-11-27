import {
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  Camera,
  Check,
  Eye,
  FileSignature,
  FileText,
  KanbanSquare,
  KeyRound,
  Languages,
  LayoutDashboard,
  Lightbulb,
  Lock,
  MapPin,
  Palette,
  Receipt,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/content/types";

const icons: Record<IconName, React.ComponentType<LucideProps>> = {
  users: Users,
  kanban: KanbanSquare,
  "file-text": FileText,
  "file-signature": FileSignature,
  receipt: Receipt,
  calendar: Calendar,
  workflow: Workflow,
  layout: LayoutDashboard,
  "bar-chart": BarChart3,
  languages: Languages,
  "map-pin": MapPin,
  sparkles: Sparkles,
  shield: ShieldCheck,
  briefcase: Briefcase,
  palette: Palette,
  building: Building2,
  camera: Camera,
  lightbulb: Lightbulb,
  check: Check,
  lock: Lock,
  key: KeyRound,
  server: Server,
  eye: Eye,
};

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = icons[name] ?? Sparkles;
  return <Component aria-hidden="true" strokeWidth={1.75} {...props} />;
}

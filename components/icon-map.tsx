import {
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Gavel,
  Handshake,
  HeartHandshake,
  Landmark,
  MessagesSquare,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

import type { IconName } from "@/types/content";

export const iconMap: Record<IconName, LucideIcon> = {
  briefcase: BriefcaseBusiness,
  building: Building2,
  "check-circle": CheckCircle2,
  "clipboard-check": ClipboardCheck,
  "file-check": FileCheck2,
  "file-text": FileText,
  gavel: Gavel,
  handshake: Handshake,
  "heart-handshake": HeartHandshake,
  landmark: Landmark,
  "messages-square": MessagesSquare,
  scale: Scale,
  "shield-check": ShieldCheck,
  sparkles: Sparkles,
  users: Users,
};

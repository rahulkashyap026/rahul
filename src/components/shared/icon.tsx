import * as Icons from "lucide-react";
import { type LucideProps } from "lucide-react";
import {
   Search,
  BadgeDollarSign,
  Users,
  MapPin,
  Palette,
  Layout,
  PenTool,
  Target,
  Megaphone,
  BadgeCheck,
Laptop,
Monitor,
  
} from "lucide-react";

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const LucideIcon = (Icons as unknown as Record<string, React.FC<LucideProps>>)[name];
  if (!LucideIcon) return <Icons.Circle {...props} />;
  return <LucideIcon {...props} />;
}
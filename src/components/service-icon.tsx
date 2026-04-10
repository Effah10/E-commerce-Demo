import type { Service } from "@/lib/data";
import {
  Bed,
  Blinds,
  Camera,
  Flame,
  Snowflake,
  Wind,
  Zap,
} from "lucide-react";

const map = {
  curtains: Blinds,
  bed: Bed,
  zap: Zap,
  camera: Camera,
  flame: Flame,
  wind: Wind,
  snowflake: Snowflake,
} as const;

export function ServiceIcon({
  icon,
  className,
}: {
  icon: Service["icon"];
  className?: string;
}) {
  const Cmp = map[icon];
  return <Cmp className={className} aria-hidden />;
}

import { UrgencyLevel } from "@/types/domain";
import { StatusBadge } from "./StatusBadge";

export function UrgencyBadge({ level }: { level: UrgencyLevel }) {
  return <StatusBadge label={level} />;
}

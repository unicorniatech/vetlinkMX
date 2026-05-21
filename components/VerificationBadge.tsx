import { VerificationStatus } from "@/types/domain";
import { StatusBadge } from "./StatusBadge";

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  return <StatusBadge label={status} />;
}

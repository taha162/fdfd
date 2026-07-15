/**
 * Result contract for admin mutations driven by useActionState:
 * `null` (idle) → "saved" or "error". Redirecting actions never resolve.
 */
export type AdminActionState =
  { status: "error"; message: string } | { status: "saved" } | null;

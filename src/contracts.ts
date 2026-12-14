export const CONTRACT_VERSION = '0.1.0-draft' as const;
export type OpaqueId = string;
export type UtcInstant = string;
export type LocalDate = string;
export type Revision = number;
export type ErrorCode = 'INVALID_INPUT' | 'UNAUTHENTICATED' | 'FORBIDDEN' |
  'NOT_FOUND' | 'STEP_UP_REQUIRED' | 'CONFLICT' | 'RATE_LIMITED' | 'UNAVAILABLE' | 'INTERNAL';
export type ApiError = { code: ErrorCode; correlationId: OpaqueId };
export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: ApiError };
export type Page<T> = { items: readonly T[]; nextCursor: string | null };
export type Freshness =
  | { status: 'fresh' | 'stale'; observedAt: UtcInstant }
  | { status: 'unavailable'; observedAt: UtcInstant | null };
export type Projection<T> =
  | { freshness: Extract<Freshness, {status: 'fresh' | 'stale'}>; data: T }
  | { freshness: Extract<Freshness, {status: 'unavailable'}>; data: null };
export type RecordVersion = { id: OpaqueId; revision: Revision; createdAt: UtcInstant; updatedAt: UtcInstant };
export type SourceReference = { source: string; externalId: OpaqueId | null; observedAt: UtcInstant | null; importedAt: UtcInstant; localDate: LocalDate | null; timeZone: string | null };
export type DeliveryState = 'pending' | 'delivered' | 'failed' | 'cancelled';
export type NotificationRef = { id: OpaqueId; source: string; sourceId: OpaqueId; dedupeKey: string; dueAt: UtcInstant; safeTitle: string; channel: 'in_app' | 'email'; state: DeliveryState };
export type ActivityRef = { id: OpaqueId; source: string; sourceId: OpaqueId; occurredAt: UtcInstant; safeLabel: string };

// Parse bounded integer query values; absent uses the documented default.
export function parsePageSize(value: unknown): number | null {
  if (value === undefined) return 25;
  if (typeof value !== 'string' || !/^[1-9][0-9]{0,2}$/.test(value)) return null;
  const n = Number(value);
  return n <= 100 ? n : null;
}

export function isUtcInstant(value: unknown): value is UtcInstant {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)) return false;
  const d = new Date(value);
  return Number.isFinite(d.getTime()) && d.toISOString() === value;
}

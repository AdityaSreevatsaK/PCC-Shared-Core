# Draft contracts

The initial wire types are provisional. Use opaque identifiers, UTC ISO timestamps with milliseconds, explicit local calendar dates and IANA time zones when required. Type aliases alone do not validate untrusted JSON. Validate every incoming field at the server boundary. Cursor tokens are opaque and scoped server-side; reject malformed, expired or mismatched cursors. Bound page size to 1–100, default 25.

Return discriminated success/error envelopes with safe error codes and an opaque correlation ID; no stack traces, provider messages or private payloads. Each projection carries freshness, and an unavailable projection must contain no data. Stale data is allowed only after successful authorisation. Record mutations use server-enforced revisions; an identifier is not proof of ownership.

Notification and activity references use generic labels; any externally delivered label requires additional server-side content filtering. These shapes are not permission decisions, persisted schemas or a delivery implementation. Shared tokens specify semantic roles, not a final theme. No package is published or consumed yet.

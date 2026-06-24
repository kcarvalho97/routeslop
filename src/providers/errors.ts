export type ProviderErrorCode =
  | "invalid_configuration"
  | "missing_credentials"
  | "invalid_address"
  | "no_geocoding_result"
  | "no_route"
  | "authentication_failure"
  | "quota_exceeded"
  | "rate_limited"
  | "timeout"
  | "malformed_provider_response"
  | "unsupported_capability"
  | "provider_unavailable"
  | "stale_cache_only"
  | "licence_display_restriction";

export class ProviderError extends Error {
  constructor(
    public readonly code: ProviderErrorCode,
    message: string,
    public readonly provider: string,
    public readonly status = 400
  ) {
    super(message);
  }
}

export function safeProviderError(error: unknown): {
  code: string;
  message: string;
  status: number;
} {
  if (error instanceof ProviderError) {
    return { code: error.code, message: error.message, status: error.status };
  }
  return { code: "provider_unavailable", message: "Provider request failed safely.", status: 503 };
}

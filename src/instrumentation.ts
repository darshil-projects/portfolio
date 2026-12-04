import { OTLPLogExporter } from '@opentelemetry/exporter-logs-otlp-http';
import { resourceFromAttributes } from '@opentelemetry/resources';
import { BatchLogRecordProcessor, LoggerProvider } from '@opentelemetry/sdk-logs';

const token = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim();
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
const missingVariable = !token
  ? 'NEXT_PUBLIC_POSTHOG_KEY'
  : !host
    ? 'NEXT_PUBLIC_POSTHOG_HOST'
    : null;

if (missingVariable && process.env.NODE_ENV !== 'production') {
  console.warn(
    `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
  );
}

export const posthogLogProvider =
  token && host
    ? new LoggerProvider({
        resource: resourceFromAttributes({ 'service.name': 'portfolio' }),
        processors: [
          new BatchLogRecordProcessor({
            exporter: new OTLPLogExporter({
              url: `${host.replace(/\/$/, '')}/i/v1/logs`,
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
              },
              timeoutMillis: 2000,
            }),
          }),
        ],
      })
    : null;

export const posthogLogger = posthogLogProvider?.getLogger('portfolio.posthog');

export async function flushPostHogLogs() {
  await posthogLogProvider?.forceFlush().catch(() => {});
}

export function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs' && posthogLogProvider) {
    process.once('beforeExit', () => {
      void flushPostHogLogs();
    });
  }
}

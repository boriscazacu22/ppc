import { usePostHog } from "@posthog/react";

const hasPostHogToken = Boolean(import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim());

/**
 * Returns a capture function that is a no-op when PostHog is not configured
 * (the provider is not mounted in that case), so a missing token never breaks the UI.
 */
export function useCapture() {
  const posthog = usePostHog();
  return (event: string, properties?: Record<string, unknown>) => {
    if (!hasPostHogToken) return;
    posthog.capture(event, properties);
  };
}

type LogAttributes = Record<string, string | number | boolean>;

/**
 * Dedicated PostHog logger. Only lines emitted through this hook are sent to PostHog Logs;
 * the app's existing console output is not exported. No-op when PostHog is not configured.
 */
export function usePostHogLogger() {
  const posthog = usePostHog();
  return {
    info: (message: string, attributes?: LogAttributes) => {
      if (!hasPostHogToken) return;
      posthog.logger.info(message, attributes);
    },
    error: (message: string, attributes?: LogAttributes) => {
      if (!hasPostHogToken) return;
      posthog.logger.error(message, attributes);
    },
  };
}

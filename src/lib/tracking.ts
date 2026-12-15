declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: { track?: (event: string, payload?: Record<string, unknown>) => void };
  }
}

export type ConversionEventName =
  | 'Contact'
  | 'Lead'
  | 'InitiateCheckout'
  | 'CompleteRegistration'
  | 'ViewProgram';

export function trackConversionEvent(
  eventName: ConversionEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
    if (typeof window.fbq === 'function') {
      window.fbq('track', eventName, params || {});
    }
    if (window.ttq && typeof window.ttq.track === 'function') {
      window.ttq.track(eventName, params || {});
    }
  } catch {
    // Non-blocking telemetry
  }
}

export function buildWhatsAppUrl(rawPhone: string, message: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  const normalized = digits.startsWith('0')
    ? `62${digits.slice(1)}`
    : digits.startsWith('62')
      ? digits
      : `62${digits}`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

// Sends a custom event to Google Analytics. index.html only loads GA on the live site for real visitors,
// so on localhost, previews, and Greg's dev flag window.gtag is missing and this does nothing.
// Never pass an email address or anything personal here: only public ids like an idea's "b7-01".
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function track(event: string, params: Record<string, string> = {}) {
  try {
    window.gtag?.('event', event, params)
  } catch {
    // Analytics must never break the page.
  }
}

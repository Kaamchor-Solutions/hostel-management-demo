export {}

declare global {
  interface Window {
    /** Set by OnboardingGuide so the header's Guide button can reopen it. */
    openHostelGuide?: () => void
  }
}

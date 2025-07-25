export {};

declare global {
  interface Window {
		showThemeSpinner?: () => void;
    gtag: (...args: any[]) => void;
  }
}

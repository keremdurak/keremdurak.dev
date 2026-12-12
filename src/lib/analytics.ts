interface AnalyticsConfig {
  provider: 'plausible' | 'umami';
  scriptUrl: `https://${string}`;
  siteId: string;
}

// Placeholder: no provider has been chosen, and nothing reads this value yet.
// Adding a provider also means allowing its host in the Content-Security-Policy.
export const analytics: AnalyticsConfig | null = null;

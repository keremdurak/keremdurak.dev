interface NewsletterConfig {
  /** URL the subscription form posts to. */
  formAction: `https://${string}`;
}

// While this is null, the subscription section is not rendered at all.
// Setting it also means allowing the host in the CSP `form-action` directive.
export const newsletter: NewsletterConfig | null = null;

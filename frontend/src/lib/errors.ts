/**
 * Text to show for something caught in a `catch`. Anything with a `message`
 * counts, not only `Error`, because the Python bridge can reject with either.
 */
export function errorMessage(e: unknown): string {
  const message = (e as { message?: unknown } | null | undefined)?.message;
  return String(message ?? e);
}

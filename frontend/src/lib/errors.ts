/** Text to show for something caught in a `catch`: its `message`, or the value itself. */
export function errorMessage(e: unknown): string {
  const message = (e as { message?: unknown } | null | undefined)?.message;
  return String(message ?? e);
}

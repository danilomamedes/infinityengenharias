export function buildWhatsAppUrl(baseUrl: string, message?: string): string {
  if (!message) {
    return baseUrl;
  }
  const separator = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${separator}text=${encodeURIComponent(message)}`;
}

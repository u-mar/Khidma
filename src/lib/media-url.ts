export function normalizeImageUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return trimmed;

  const imgurPageMatch = trimmed.match(
    /^https?:\/\/(?:www\.)?imgur\.com\/(?:gallery\/|a\/)?([a-zA-Z0-9]+)(?:\.[a-zA-Z0-9]+)?\/?(?:\?.*)?$/
  );

  if (imgurPageMatch) {
    return `https://i.imgur.com/${imgurPageMatch[1]}`;
  }

  const imgurDirectNoExt = trimmed.match(
    /^https?:\/\/i\.imgur\.com\/([a-zA-Z0-9]+)\/?(?:\?.*)?$/
  );

  if (imgurDirectNoExt && !trimmed.match(/\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i)) {
    return `https://i.imgur.com/${imgurDirectNoExt[1]}`;
  }

  return trimmed;
}

export function normalizeImageUrls(urls: string[]): string[] {
  return urls.map(normalizeImageUrl).filter(Boolean);
}

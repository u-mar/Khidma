export function normalizeImageUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return trimmed;

  // Gallery/album link with #imageId — e.g. imgur.com/gallery/slug#ptW1uSo
  const galleryHashMatch = trimmed.match(
    /^https?:\/\/(?:www\.)?imgur\.com\/(?:gallery|a)\/[^#]+#([a-zA-Z0-9]+)/
  );
  if (galleryHashMatch) {
    return `https://i.imgur.com/${galleryHashMatch[1]}.jpg`;
  }

  // Single image page — e.g. imgur.com/abc123
  const singlePageMatch = trimmed.match(
    /^https?:\/\/(?:www\.)?imgur\.com\/([a-zA-Z0-9]{5,8})(?:\.[a-zA-Z0-9]+)?\/?(?:\?.*)?$/
  );
  if (singlePageMatch) {
    return `https://i.imgur.com/${singlePageMatch[1]}.jpg`;
  }

  // Direct i.imgur.com link without extension
  const imgurDirectNoExt = trimmed.match(
    /^https?:\/\/i\.imgur\.com\/([a-zA-Z0-9]+)\/?(?:\?.*)?$/
  );
  if (imgurDirectNoExt && !trimmed.match(/\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i)) {
    return `https://i.imgur.com/${imgurDirectNoExt[1]}.jpg`;
  }

  return trimmed;
}

export function normalizeImageUrls(urls: string[]): string[] {
  return urls.map(normalizeImageUrl).filter(Boolean);
}

export function isImgurUrl(url: string): boolean {
  return /imgur\.com/i.test(url);
}

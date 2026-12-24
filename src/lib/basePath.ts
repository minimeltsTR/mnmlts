// Root domain'de yayınlanıyor (https://minimelts.com.tr/)
// next.config.ts ile aynı olmalı: basePath ve assetPrefix (şu an yok).
export const BASE_PATH = "";

// Görsel yollarına basePath ekler. Şu an root domain'de olduğu için boş döner.
export function imagePath(path: string): string {
  return `${BASE_PATH}${path}`;
}

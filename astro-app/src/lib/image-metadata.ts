export interface ImageDimensions {
  width: number;
  height: number;
}

export interface ResponsiveImageMeta extends ImageDimensions {
  variants?: Record<string, string>;
}

export function responsiveImageSrcSet(
  src: string,
  meta: ResponsiveImageMeta | undefined,
  resolve: (value: string) => string = (value) => value,
): string | undefined {
  if (!meta?.width) return undefined;
  const entries = Object.entries(meta.variants || {})
    .map(([width, value]) => [Number(width), resolve(value)] as const)
    .filter(([width, value]) => Number.isFinite(width) && width > 0 && Boolean(value))
    .sort(([a], [b]) => a - b)
    .map(([width, value]) => `${value} ${width}w`);
  entries.push(`${src} ${meta.width}w`);
  return entries.join(", ");
}

const PRODUCT_CUTOUT_DIMENSIONS: Record<string, ImageDimensions> = {
  anemometer: { width: 429, height: 375 },
  "barometric-pressure": { width: 390, height: 358 },
  "battery-level-monitoring": { width: 468, height: 525 },
  "co2-sensor": { width: 344, height: 369 },
  "door-sensor": { width: 263, height: 420 },
  "indoor-tilt": { width: 491, height: 362 },
  "ip67-outdoor-temperature": { width: 491, height: 362 },
  // Supabase-hosted (assets/products/lumiosafe/) — the featured, eager-loaded
  // image on /products, so it needs dimensions to reserve its box before load.
  "lumiosafe-white": { width: 1000, height: 1000 },
  "lumiosafe-red": { width: 1000, height: 1000 },
  "lumiosafe-green": { width: 1000, height: 1000 },
  "lumiosafe-blue": { width: 1000, height: 1000 },
  "lumiosafe-yellow": { width: 1000, height: 1000 },
  // public/assets/lumiosafe/ light-mode shots: generic file names, so keyed with
  // their folder to avoid matching an unrelated "cyan.webp" elsewhere.
  "lumiosafe/white-light": { width: 500, height: 500 },
  "lumiosafe/cyan": { width: 500, height: 500 },
  "lumiosafe/magenta": { width: 500, height: 500 },
  "modbus-bridge": { width: 819, height: 1024 },
  "panic-button": { width: 326, height: 400 },
  "soil-moisture": { width: 373, height: 375 },
  "soil-temperature-moisture-sensor": { width: 819, height: 1024 },
  "temperature-humidity-sensor": { width: 375, height: 350 },
  "tilt-sensor": { width: 275, height: 370 },
  "ultrasonic-level": { width: 266, height: 408 },
  willowane: { width: 819, height: 1024 },
  "willowbee-lorawan-module": { width: 444, height: 375 },
  willowbee: { width: 819, height: 1024 },
  willowgps: { width: 819, height: 1024 },
  willowpre: { width: 819, height: 1024 },
  willowsens: { width: 819, height: 1024 },
  willowsonic: { width: 819, height: 1024 },
  willowtemp: { width: 819, height: 1024 },
  willowtilt: { width: 819, height: 1024 },
};

const CLIENT_LOGO_DIMENSIONS: Record<string, ImageDimensions> = {
  "aero.png": { width: 295, height: 143 },
  "beko.png": { width: 298, height: 174 },
  "cocacola.png": { width: 298, height: 133 },
  "honeywell.png": { width: 298, height: 70 },
  "slb.png": { width: 228, height: 161 },
};

const fileName = (src: string) => src.split("?")[0].split("/").pop() || "";

export function productCutoutDimensions(src: string): ImageDimensions | undefined {
  const base = fileName(src).replace(/\.320\.webp$/i, "").replace(/\.(?:png|webp)$/i, "");
  const folder = src.split("?")[0].split("/").slice(-2, -1)[0] || "";
  return PRODUCT_CUTOUT_DIMENSIONS[`${folder}/${base}`] || PRODUCT_CUTOUT_DIMENSIONS[base];
}

// Solution "usage-only" visuals (assets/images/usage-only/{png,webp}/<name>-1200.*)
// are all generated at 1200×780; the smaller -480/-768 variants keep that ratio.
export function usageImageDimensions(src: string): ImageDimensions | undefined {
  return /\/usage-only\/(?:png|webp)\/[^/?]+-1200\.(?:png|webp)(?:\?.*)?$/i.test(src)
    ? { width: 1200, height: 780 }
    : undefined;
}

export function clientLogoDimensions(src: string): ImageDimensions | undefined {
  return CLIENT_LOGO_DIMENSIONS[fileName(src).toLowerCase()];
}

export function clientLogoWebpSrc(src: string): string {
  return /\/assets\/client-logos\/[^/?]+\.png(?:\?.*)?$/i.test(src)
    ? src.replace(/\.png(?=\?|$)/i, ".webp")
    : src;
}

export function clientLogoSrcSet(src: string): string | undefined {
  if (!/\/assets\/client-logos\/[^/?]+\.(?:png|webp)(?:\?.*)?$/i.test(src)) return undefined;
  const optimized = clientLogoWebpSrc(src).split("?")[0];
  const dimensions = clientLogoDimensions(src);
  if (!dimensions) return undefined;
  return `${optimized.replace(/\.webp$/i, ".160.webp")} 160w, ${optimized.replace(/\.webp$/i, ".192.webp")} 192w, ${optimized} ${dimensions.width}w`;
}

export function productCutoutSrcSet(src: string): string | undefined {
  if (!/\/assets\/product-cutouts\/[^/?]+\.(?:png|webp)(?:\?.*)?$/i.test(src)) return undefined;
  // CMS records created before the responsive pipeline can point at the old
  // `.320.webp` derivative. Always derive candidates from the canonical base;
  // otherwise browsers request non-existent names such as `.320.160.webp`.
  const clean = src
    .split("?")[0]
    .replace(/\.png$/i, ".webp")
    .replace(/\.320\.webp$/i, ".webp");
  const dimensions = productCutoutDimensions(clean);
  if (!dimensions) return undefined;
  const candidates = [160, 240, 320, 480, 640]
    .filter((width) => width < dimensions.width)
    .map((width) => `${clean.replace(/\.webp$/i, `.${width}.webp`)} ${width}w`);
  candidates.push(`${clean} ${dimensions.width}w`);
  return candidates.join(", ");
}

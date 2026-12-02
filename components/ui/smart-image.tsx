import Image, { type ImageProps } from "next/image";

// Must match images.remotePatterns in next.config.ts.
const OPTIMISED_HOSTS = ["https://cdn.sanity.io/", "https://images.unsplash.com/"];

type SmartImageProps = Omit<ImageProps, "src"> & { src: string | undefined };

/**
 * next/image for content images. Editors can paste any URL in Sanity, and next/image throws on hosts that
 * are not configured, so those are served as they are instead of breaking the build.
 */
export function SmartImage({ src, alt, ...props }: SmartImageProps) {
  if (!src) return null;
  const local = src.startsWith("/") && !src.startsWith("//");
  const optimised = local || OPTIMISED_HOSTS.some((h) => src.startsWith(h));
  return <Image src={src} alt={alt} unoptimized={!optimised || undefined} {...props} />;
}

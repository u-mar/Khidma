import Image, { type ImageProps } from "next/image";
import { isImgurUrl, normalizeImageUrl } from "@/lib/media-url";

type PropertyImageProps = Omit<ImageProps, "src"> & {
  src: string;
};

export default function PropertyImage({ src, alt, ...props }: PropertyImageProps) {
  const normalizedSrc = normalizeImageUrl(src);

  return (
    <Image
      src={normalizedSrc}
      alt={alt}
      unoptimized={isImgurUrl(normalizedSrc)}
      {...props}
    />
  );
}

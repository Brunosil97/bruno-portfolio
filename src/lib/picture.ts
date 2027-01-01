import { getImage } from 'astro:assets'
import type { ImageMetadata } from 'astro'

export interface Picture {
  src: string
  srcset: string
  sizes: string
  width: number
  height: number
  alt: string
}

/** Responsive image attributes for Vue components, which can't use Astro's <Image>. */
export async function picture(
  src: ImageMetadata,
  alt: string,
  width: number,
  sizes = `${width}px`,
): Promise<Picture> {
  const largest = Math.min(width * 2, src.width)
  const img = await getImage({
    src,
    width: Math.min(width, src.width),
    widths: [...new Set([Math.min(width, src.width), largest])],
    sizes,
    format: 'webp',
  })
  return {
    src: img.src,
    srcset: img.srcSet.attribute,
    sizes,
    width: Number(img.attributes.width),
    height: Number(img.attributes.height),
    alt,
  }
}

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'
import sharp from 'sharp'
import { HERO_FILE, HERO_SIZES } from './src/components/Hero_home/heroImage.js'

// Import a photo with one of these names to get AVIF and WebP versions in the
// sizes the page needs, e.g. `import photo from "./photo.jpg?banner"`.
// Render the result with <Picture>. Widths never exceed the original photo.
const picture = (w) => ({ w, format: 'avif;webp', quality: '62', as: 'picture' })
const IMAGE_PRESETS = {
  product: picture('180;270;540'),
  tile: picture('240;320;480'),
  photo: picture('360;640;960'),
  hero: picture('640;960'),
  banner: picture('960;1440;1920'),
  logo: { ...picture('160;320'), quality: '80' },
  // A tiny blurred copy, inlined and shown until the real photo arrives
  preview: { w: '16', format: 'webp', quality: '40', inline: '' },
}

const imageDirectives = (url) => {
  const name = Object.keys(IMAGE_PRESETS).find((key) => url.searchParams.has(key))
  return new URLSearchParams(name ? IMAGE_PRESETS[name] : {})
}

// The page is drawn by JavaScript, so without this the browser finds the hero
// photo only after the script has run. Only the home page needs it.
const preloadHero = () => ({
  name: 'preload-hero',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    async handler(_html, { bundle }) {
      const files = Object.values(bundle).filter(
        (file) =>
          file.fileName.endsWith('.avif') &&
          file.originalFileNames?.some((name) => name.endsWith(HERO_FILE)),
      )
      if (files.length === 0) throw new Error(`preload-hero: ${HERO_FILE} is not in the build`)
      const srcset = await Promise.all(
        files.map(async (file) => {
          const { width } = await sharp(file.source).metadata()
          return `/${file.fileName} ${width}w`
        }),
      )
      const link = {
        rel: 'preload',
        as: 'image',
        type: 'image/avif',
        fetchPriority: 'high',
        imageSrcset: srcset.join(', '),
        imageSizes: HERO_SIZES,
      }
      return [
        {
          tag: 'script',
          children: `if(location.pathname==="/")document.head.append(Object.assign(document.createElement("link"),${JSON.stringify(link)}))`,
          injectTo: 'head-prepend',
        },
      ]
    },
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), imagetools({ defaultDirectives: imageDirectives }), preloadHero()],
})

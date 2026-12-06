import profile from '@/data/profile.json'
import content from '@/data/content.json'

/**
 * PWA manifest as a route rather than a static file, so it cannot drift from
 * data/profile.json the way public/favicons/manifest.webmanifest did.
 *
 * Next.js serves this at /manifest.webmanifest — app/layout.js points its
 * `manifest` metadata field there.
 */
export default function manifest() {
  return {
    name: profile.name.full,
    short_name: profile.name.first,
    description: content.site.manifestDescription,
    dir: 'auto',
    lang: 'en-IN',
    display: 'standalone',
    orientation: 'any',
    start_url: '/',
    background_color: '#ffffff',
    theme_color: '#14145e',
    icons: [
      {
        src: '/favicons/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/favicons/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  }
}

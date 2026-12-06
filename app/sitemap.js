import { SITE_URL } from '@/lib/siteConfig'

// Kept in one list so a new route is a single line rather than a copy-pasted
// object. lastModified is stamped once per build, not once per entry.
const ROUTES = [
  { path: '',                   priority: 1,   changeFrequency: 'monthly' },
  { path: '/projects',          priority: 0.8, changeFrequency: 'monthly' },
  { path: '/certifications',    priority: 0.7, changeFrequency: 'monthly' },
  { path: '/terms-of-service',  priority: 0.3, changeFrequency: 'monthly' },
  { path: '/privacy-policy',    priority: 0.3, changeFrequency: 'monthly' },
]

export default function sitemap() {
  const lastModified = new Date()
  return ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}

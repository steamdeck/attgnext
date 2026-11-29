import { MetadataRoute } from 'next'

// Required for static export
export const dynamic = 'force-static'
export const revalidate = false

export default function robots(): MetadataRoute.Robots {
  // Get the base URL dynamically based on environment
  let baseUrl = process.env.NEXT_PUBLIC_BASE_URL
  
  if (!baseUrl) {
    if (process.env.NODE_ENV === 'development') {
      // In development, try to detect the actual port
      const port = process.env.PORT || process.env.NEXT_PORT || 3000
      baseUrl = `http://localhost:${port}`
    } else {
      // In production, use your actual domain
      baseUrl = 'https://www.attechglobal.com'
    }
  }
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/private/',
          '/admin/',
          '/api/',
          '/_next/',
          '/Components/',
        ],
      },
      // AI search / answer-engine crawlers: explicitly allowed.
      // Training-control bots (GPTBot/ClaudeBot/Google-Extended) are NOT
      // blocked here; add a separate group only if you opt out of training.
      {
        userAgent: ['OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User', 'Claude-SearchBot', 'Claude-User', 'Google-Extended'],
        allow: '/',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}

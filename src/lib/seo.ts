import type { Metadata } from 'next'

export const SITE_URL = 'https://designbyramon.com.br'
export const SITE_NAME = 'Design by Ramon'

export const OG_IMAGE = {
  url: '/img/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Design by Ramon · Identidade Visual Estratégica',
}

/**
 * Metadata de uma página interna: título (o template do layout adiciona
 * "· Design by Ramon"), canonical próprio e Open Graph/Twitter com a URL da página.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  const fullTitle = `${title} · ${SITE_NAME}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  }
}

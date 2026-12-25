import type { Metadata } from 'next'
import Layout from '@/components/Layout'
import Header from '@/components/Header'
import About from '@/components/About/About'
import { getBlogPostMetadata } from '@/lib/blog'
import { createLocalePageUrl, getSiteConfig } from '@/lib/config'
import { isValidLocale, type Locale } from '@/lib/i18n'
import Works from '@/components/Works/Works'
import Carriers from '@/components/Carriers/Carriers'
import BlogSection from '@/components/Blog/BlogSection'
import Education from '@/components/Research/Education'
import Publications from '@/components/Research/Publications'
import Awards from '@/components/Research/Awards'
import Presentations from '@/components/Research/Presentations'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isValidLocale(locale)) return {}

  const config = getSiteConfig(locale)
  const pageUrl = createLocalePageUrl(locale as Locale, '/')

  return {
    title: config.title,
    description: config.description,
    alternates: {
      canonical: pageUrl,
      languages: {
        ja: createLocalePageUrl('ja', '/'),
        en: createLocalePageUrl('en', '/'),
      },
    },
    openGraph: {
      url: pageUrl,
      title: config.title,
      description: config.description,
      siteName: config.siteName,
      locale: locale === 'ja' ? 'ja_JP' : 'en_US',
    },
  }
}

export async function generateStaticParams(): Promise<{ locale: string }[]> {
  return [{ locale: 'ja' }, { locale: 'en' }]
}

export default async function LocaleHomePage({ params }: Props) {
  const { locale } = await params
  const posts = getBlogPostMetadata(locale as 'ja' | 'en')

  return (
    <Layout header={<Header />}>
      <About />
      <Publications />
      <Carriers />
      <Education />
      <Awards />
      <Works />
      <BlogSection posts={posts} />
      <Presentations />
    </Layout>
  )
}

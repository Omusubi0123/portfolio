'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getLocaleFromAcceptLanguage } from '@/lib/i18n'

export default function BlogSlugRedirectClient({
  slug,
}: {
  slug: string
}) {
  const router = useRouter()

  useEffect(() => {
    const locale =
      typeof navigator !== 'undefined'
        ? getLocaleFromAcceptLanguage(navigator.language)
        : 'ja'
    router.replace(`/${locale}/blog/${slug}`)
  }, [router, slug])

  return null
}

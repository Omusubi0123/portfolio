"use client"

import { useState, useEffect, useRef } from "react"
import { usePathname } from 'next/navigation'
import NextLink from 'next/link'
import { useTranslations } from 'next-intl'
import { isValidLocale, type Locale } from '@/lib/i18n'

const LOCALES: Locale[] = ['ja', 'en']

function getLocaleFromPathname(pathname: string): Locale {
  const segment = pathname.split('/')[1]
  return isValidLocale(segment) ? segment : 'ja'
}

export default function Header() {
  const t = useTranslations('nav')
  const tResearch = useTranslations('research')
  const tCommon = useTranslations('common')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const headerRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const locale = getLocaleFromPathname(pathname)
  const isBlogPage = pathname.startsWith(`/${locale}/blog`)

  const homeHref = `/${locale}/`
  const blogHref = `/${locale}/blog`
  const cvHref = '/cv.pdf'

  const navItems = [
    { label: tResearch('publications'), href: `${homeHref}#publications` },
    { label: tResearch('presentations'), href: `${homeHref}#presentations` },
    { label: t('blog'), href: blogHref },
  ]

  useEffect(() => {
    let lastScrollY = window.pageYOffset
    const handleScroll = () => {
      if (window.innerWidth < 768) {
        const currentScrollY = window.pageYOffset
        setIsVisible(currentScrollY < lastScrollY || currentScrollY < 50)
        lastScrollY = currentScrollY
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !headerRef.current?.contains(event.target as Node)
      ) {
        setIsMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 w-full ios-white shadow-md z-50 transition-transform duration-300 md:translate-y-0 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav className="max-w-screen-lg mx-auto flex justify-between items-center px-4 sm:px-10 lg:px-20 py-4 h-16 md:h-12 backdrop-blur-sm bg-black/60 rounded-lg">
        <NextLink href={homeHref} onClick={() => setIsMenuOpen(false)} className="text-xl md:text-2xl font-bold shine-gold-text">
          {tCommon('siteName')}
        </NextLink>

        <button className="md:hidden" onClick={toggleMenu} aria-label="Menu" aria-expanded={isMenuOpen}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex md:items-center md:space-x-2">
          {navItems.map((item) => (
            <li key={item.href}>
              <NextLink
                href={item.href}
                className={`inline-flex whitespace-nowrap px-2 py-1 text-base lg:text-lg ${item.href === blogHref && isBlogPage ? 'shine-gold-text font-medium' : 'shine-silver-text-menu'}`}
              >
                {item.label}
              </NextLink>
            </li>
          ))}
          <li className="border-l border-gray-500 pl-3 ml-2">
            <a
              href={cvHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs px-2 py-1 rounded text-gray-400 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              CV
            </a>
          </li>
          <li className="flex items-center gap-2 border-l border-gray-500 pl-4">
            {LOCALES.map((loc) => (
              <NextLink
                key={loc}
                href={pathname.replace(`/${locale}`, `/${loc}`) || `/${loc}/`}
                className={`text-sm px-2 py-1 rounded transition ${
                  loc === locale
                    ? 'bg-yellow-600/30 text-yellow-400 font-medium'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {loc === 'ja' ? t('ja') : t('en')}
              </NextLink>
            ))}
          </li>
        </ul>
      </nav>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div ref={menuRef} className="md:hidden fixed top-16 right-0 max-h-[calc(100dvh-4rem)] w-56 overflow-y-auto bg-black/90 backdrop-blur-md rounded-bl-lg shadow-lg border border-gray-700/50">
          <ul className="py-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <NextLink
                  href={item.href}
                  className="block px-4 py-2 text-lg shine-silver-text"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </NextLink>
              </li>
            ))}
            <li className="px-4 py-2 border-t border-gray-600 mt-2">
              <a
                href={cvHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-300 hover:text-white inline-flex items-center gap-1.5"
                onClick={() => setIsMenuOpen(false)}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                CV
              </a>
            </li>
            <li className="px-4 py-2 flex gap-2">
              {LOCALES.map((loc) => (
                <NextLink
                  key={loc}
                  href={pathname.replace(`/${locale}`, `/${loc}`) || `/${loc}/`}
                  className={`text-sm ${loc === locale ? 'text-yellow-400 font-medium' : 'text-gray-400'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {loc === 'ja' ? t('ja') : t('en')}
                </NextLink>
              ))}
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

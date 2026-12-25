"use client"

import React, { useState } from "react"
import { motion, useAnimation } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useTranslations, useLocale } from "next-intl"
import Section from "../Section"
import PublicationPopup from "./PublicationPopup"
import ImageLightbox from "./ImageLightbox"
import { getPublications } from "@/data"
import type { Publication } from "@/data"
import { FaExternalLinkAlt } from "react-icons/fa"

const LINK_COLORS: Record<string, { bg: string; text: string; border: string; hoverBg: string }> = {
  arXiv:      { bg: 'bg-red-600/20',    text: 'text-red-300',    border: 'border-red-500/40',    hoverBg: 'hover:bg-red-600/30' },
  Code:       { bg: 'bg-green-600/20',   text: 'text-green-300',  border: 'border-green-500/40',  hoverBg: 'hover:bg-green-600/30' },
  OpenReview: { bg: 'bg-purple-600/20',  text: 'text-purple-300', border: 'border-purple-500/40', hoverBg: 'hover:bg-purple-600/30' },
}

const DEFAULT_LINK_COLOR = { bg: 'bg-white/5', text: 'text-gray-300', border: 'border-gray-600/50', hoverBg: 'hover:bg-white/10' }

function getLinkColor(label: string) {
  return LINK_COLORS[label] || DEFAULT_LINK_COLOR
}

const PublicationCard: React.FC<{ pub: Publication; index: number; onClick: () => void; onImageClick: () => void }> = ({ pub, index, onClick, onImageClick }) => {
  const t = useTranslations('research')
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.1 })
  const controls = useAnimation()

  React.useEffect(() => {
    controls.start(inView ? "visible" : "hidden")
  }, [controls, inView])

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: index * 0.15, ease: "easeOut" as const },
    },
  }

  return (
    <motion.div ref={ref} animate={controls} initial="hidden" variants={variants}>
      <article
        className="h-full bg-black/20 backdrop-blur-sm rounded-lg p-2 md:p-2.5 border border-gray-500/50 hover:border-gray-400/70 transition-all duration-300 hover:bg-black/30 cursor-pointer transform hover:scale-[1.01]"
        onClick={onClick}
      >
        <div className="flex h-full flex-col gap-2 sm:flex-row sm:gap-2.5">
          {pub.thumbnail && (
            <button
              type="button"
              onClick={(event) => { event.stopPropagation(); onImageClick() }}
              className="relative aspect-[16/10] w-full shrink-0 cursor-zoom-in overflow-hidden rounded-lg border border-gray-600/50 bg-black/30 sm:aspect-auto sm:w-1/3 sm:max-w-[15.5rem]"
              aria-label={`Enlarge thumbnail for ${pub.title}`}
            >
              <img src={pub.thumbnail} alt={pub.title} className="absolute inset-0 h-full w-full object-cover" />
            </button>
          )}

          <div className="flex min-w-0 flex-1 flex-col">
            <h3 className="text-base md:text-lg font-bold shine-gold-text mb-1 leading-snug">
              {pub.title}
            </h3>

            <p className="text-xs md:text-sm text-gray-300 mb-1">
              {pub.authors.map((author, i) => (
                <React.Fragment key={author}>
                  {i > 0 && ', '}
                  {pub.authorUrls?.[author] ? (
                    <a
                      href={pub.authorUrls[author]}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className={`text-blue-300 transition-colors hover:text-blue-100 hover:underline ${author === pub.highlightAuthor ? 'font-bold' : ''}`}
                    >{author}</a>
                  ) : (
                    <span className={author === pub.highlightAuthor ? 'font-bold text-white' : ''}>{author}</span>
                  )}
                </React.Fragment>
              ))}
            </p>

            <div className="flex flex-wrap items-center gap-1.5 mb-1">
              {pub.isFirstAuthor && (
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-gradient-to-r from-yellow-600/30 to-yellow-400/30 text-yellow-300 border border-yellow-500/40">
                  First Author
                </span>
              )}
              <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-gradient-to-r from-blue-600/30 to-blue-400/30 text-blue-300 border border-blue-500/40">
                {pub.venueShort}
              </span>
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
              {pub.links.map((link) => {
                const color = getLinkColor(link.label)
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium rounded-md ${color.bg} ${color.text} border ${color.border} ${color.hoverBg} hover:brightness-110 transition-all duration-200`}
                  >
                    <FaExternalLinkAlt className="w-2.5 h-2.5" />
                    {link.label}
                  </a>
                )
              })}
              {pub.citations !== undefined && (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium rounded-md bg-white/5 text-gray-400 border border-gray-600/50">
                  {t('citations')}: {pub.citations}
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    </motion.div>
  )
}

const Publications: React.FC = () => {
  const locale = useLocale()
  const publications = getPublications(locale as 'ja' | 'en')
  const t = useTranslations('research')
  const [selectedPub, setSelectedPub] = useState<Publication | null>(null)
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null)

  return (
    <Section
      id="publications"
      title={t('publications')}
      className="bg-transparent py-5 md:py-6 scroll-mt-16 [&>div]:w-full [&>div]:max-w-7xl"
      minHeight="auto"
      titleColor="shine-gold-text"
    >
      <div className="mx-auto w-full max-w-4xl px-4">
        <div className="grid auto-rows-fr gap-2">
          {publications.map((pub, index) => (
            <PublicationCard
              key={pub.id}
              pub={pub}
              index={index}
              onClick={() => setSelectedPub(pub)}
              onImageClick={() => pub.thumbnail && setSelectedImage({ src: pub.thumbnail, alt: pub.title })}
            />
          ))}
        </div>
      </div>

      {selectedPub && (
        <PublicationPopup pub={selectedPub} onClose={() => setSelectedPub(null)} />
      )}
      {selectedImage && (
        <ImageLightbox
          src={selectedImage.src}
          alt={selectedImage.alt}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </Section>
  )
}

export default Publications

"use client"

import type React from "react"
import { Box } from "@mui/material"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FaMapMarkerAlt, FaUniversity, FaLaptopCode, FaQuoteLeft } from "react-icons/fa"
import { useTranslations } from "next-intl"

const Bio: React.FC = () => {
  const t = useTranslations('bio')
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  const bioItems = [
    { icon: <FaMapMarkerAlt />, labelKey: 'from' as const, contentKey: 'from' as const },
    { icon: <FaUniversity />, labelKey: 'current' as const, contentKey: 'current' as const },
    { icon: <FaLaptopCode />, labelKey: 'major' as const, contentKey: 'major' as const },
    { icon: <FaQuoteLeft />, labelKey: 'quote' as const, contentKey: 'quote' as const },
  ]

  return (
    <Box sx={{ position: "relative" }}>
      <motion.div
        className="absolute inset-0  rounded-lg filter blur-xl mb-5 mt-5 mr-5 ml-5"
        animate={{
          scale: [1, 1.02, 1],
          rotate: [0, 1, -1, 0],
        }}
        transition={{
          duration: 5,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
        }}
      />
      <Box
        sx={{
          position: "relative",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          backdropFilter: "blur(4px)",
          borderRadius: "8px",
          padding: { xs: "8px", md: "12px" },
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.5)",
        }}
      >
        <motion.div
          className="grid grid-cols-2 gap-2 md:gap-3 items-stretch"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {bioItems.map((item, index) => (
            <motion.div
              key={index}
              className="relative group h-full"
              onMouseEnter={() => setHoveredItem(item.labelKey)}
              onMouseLeave={() => setHoveredItem(null)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              >
              <div className="bg-white/10 rounded-lg p-2 md:p-3 transition-all duration-300 group-hover:bg-white/20 h-full flex flex-col">
                <div className="flex items-center mb-1">
                  <span className="mr-2 shrink-0 text-base md:text-xl text-[#FFBF00]">{item.icon}</span>
                  <h2 className="text-sm max-[359px]:text-xs md:text-lg font-semibold shine-pink-text">{t(`${item.labelKey}.label`)}</h2>
                </div>
                <p className="ios-white whitespace-pre-line break-words text-sm max-[359px]:text-xs md:text-base">{t(`${item.contentKey}.content`)}</p>
              </div>
              <AnimatePresence>
                {hoveredItem === item.labelKey && (
                  <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                />
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </Box>
    </Box>
  )
}

export default Bio


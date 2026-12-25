"use client"

import type React from "react"
import { Box } from "@mui/material"
import { useEffect } from "react"
import { motion, useAnimation } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useTranslations } from "next-intl"
import ProfileImage from "./ProfileImage"
import Bio from "./Bio"
import SocialLinks from "./SocialLinks"
import Interests from "./Interests"


const About: React.FC = () => {
  const t = useTranslations("bio")
  const controls = useAnimation()
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  useEffect(() => {
    if (inView) {
      controls.start("visible")
    } else {
      controls.start("hidden")
    }
  }, [controls, inView])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
      },
    },
  }

  return (
    <section id="about" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pb-4 pt-[4.5rem] md:px-8 md:pb-12 md:pt-16">
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
        >
          <Particles />
      </Box>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="relative z-10 grid w-full max-w-4xl items-center gap-x-8 gap-y-3 text-white md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-y-6"
      >
        <motion.div variants={itemVariants} className="flex justify-center">
          <ProfileImage />
        </motion.div>

        <motion.div variants={itemVariants} className="flex min-w-0 flex-col gap-2 md:gap-3">
          <Bio />
          <SocialLinks />
          <Interests />
        </motion.div>
        <motion.div variants={itemVariants} className="ios-white space-y-1 text-sm leading-snug max-[359px]:text-[13px] md:col-span-2 md:text-base md:leading-relaxed">
          <p>{t("researchInterests.overview")}</p>
          <p>{t("researchInterests.focus")}</p>
        </motion.div>
      </motion.div>
    </section>
  )
}

const Particles: React.FC = () => (
  <>
    {[...Array(20)].map((_, i) => (
      <div
        key={i}
        className="absolute bg-white rounded-full opacity-20 animate-float"
        style={{
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          width: `${Math.random() * 6 + 2}px`,
          height: `${Math.random() * 6 + 2}px`,
          animationDuration: `${Math.random() * 10 + 10}s`,
          animationDelay: `${Math.random() * 5}s`,
        }}
      />
    ))}
  </>
)

export default About



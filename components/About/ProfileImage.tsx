import type React from "react";
import { motion } from "framer-motion";
import { useLocale } from "next-intl";

const ProfileImage: React.FC = () => {
  const locale = useLocale()
  const nameFont = '"Noto Serif JP", "Hiragino Mincho ProN", "Yu Mincho", "Times New Roman", serif'
  const displayName = locale === "ja" ? "井澤慶広" : "yoshihiro izawa"

  return (
    <motion.div
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
    className="relative group grid grid-cols-[auto_1fr] items-center gap-x-3 text-center md:flex md:flex-col"
  >
    {/* 背景色と枠線用の div */}
    <div className="relative row-span-2 p-1.5 md:p-2 rounded-full bg-gradient-to-r from-[#B39855] via-[#E0E0E0] to-[#B39855] transform transition-transform duration-300 hover:scale-105">
      <a
        href="https://github.com/Omusubi0123"
        target="_blank"
        rel="noopener noreferrer"
        className="relative block"
      >
        <img
          src="/profile_icon.png"
          alt="Icon"
          className="w-20 h-20 max-[359px]:size-16 md:w-32 md:h-32 lg:w-52 lg:h-52 rounded-full bg-white brightness-95 transition-filter duration-300 hover:brightness-100"
        />
      </a>
    </div>

    {/* 名前のグラデーション */}
    <motion.h1
      className={`${locale === "en" ? "row-span-2 " : ""}self-center whitespace-nowrap text-[clamp(1.5rem,7vw,2.125rem)] font-semibold tracking-tight md:mt-2 md:text-[clamp(1.875rem,4vw,3rem)] bg-clip-text text-transparent bg-gradient-to-r from-[#B39855] via-[#E0E0E0] to-[#B39855]`}
      style={{ fontFamily: nameFont }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {displayName}
    </motion.h1>
    {locale === "ja" && (
      <motion.p
        className="name-subtitle self-start whitespace-nowrap md:self-center md:mt-1 text-xs md:text-base italic tracking-[0.28em]"
        style={{ fontFamily: nameFont, fontWeight: 400 }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        yoshihiro izawa
      </motion.p>
    )}
    </motion.div>
  )
};

export default ProfileImage;

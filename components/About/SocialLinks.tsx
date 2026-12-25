import type React from "react"
import { motion } from "framer-motion"
import { FaGithub, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa"
import { SiGooglescholar } from "react-icons/si"

const SocialLinks: React.FC = () => (
  <motion.div
    className="flex space-x-4 justify-center [&>a]:transition-[color,transform] motion-safe:[&>a:hover]:scale-125 motion-safe:[&>a:focus-visible]:scale-125"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.4 }}
  >
    <a
      href="https://github.com/Omusubi0123"
      target="_blank"
      rel="noopener noreferrer"
      className="text-green-400 hover:text-white"
    >
      <FaGithub size={24} />
    </a>
    <a href="https://x.com/luckypanchh0123" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-white">
      <FaTwitter size={24} />
    </a>
    <a href="https://www.instagram.com/yoshi.i0777/" target="_blank" rel="noopener noreferrer" className="text-pink-700 hover:text-white">
      <FaInstagram size={24} />
    </a>
    <a href="https://www.linkedin.com/in/yoshihiro-izawa-104262343/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-white">
      <FaLinkedin size={24} />
    </a>
    <a
      href="https://scholar.google.com/citations?user=PamEtiIAAAAJ&hl=ja"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Google Scholar"
      className="text-orange-600 hover:text-white"
    >
      <SiGooglescholar size={24} aria-hidden="true" />
    </a>
  </motion.div>
)

export default SocialLinks


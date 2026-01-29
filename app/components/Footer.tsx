'use client'

import { motion } from 'framer-motion'
import { Heart, Github, Linkedin, Twitter, Instagram, ArrowUp } from 'lucide-react'
import Link from 'next/link'
import { socialMediaLinks } from '../sections/Contact'

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-black/80 border-t border-white/10 py-12 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold font-mono text-white">
              &lt;Pavan/&gt;
            </span>
          </div>

          <div className="flex items-center gap-6">
            {socialMediaLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
                whileHover={{ y: -3 }}
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          <motion.button
            onClick={scrollToTop}
            className="p-3 rounded-full glass-card hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          <p className="flex items-center justify-center gap-1">
            © {new Date().getFullYear()} Pavan Gupta. Made with 
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-red-500 fill-current inline" />
            </motion.span>
            using Next.js & Tailwind
          </p>
        </div>
      </div>
    </footer>
  )
}
import type { Metadata } from 'next'
import { Inter, Fira_Code } from 'next/font/google'
import './globals.css'
import { CustomCursor } from './components/Cursor'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'


const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const firaCode = Fira_Code({ subsets: ['latin'], variable: '--font-fira' })

export const metadata: Metadata = {
  title: 'Pavan Gupta | Full Stack Developer',
  description: 'Full Stack Developer specializing in React, Node.js, and Cloud Technologies. Building scalable web applications and innovative digital solutions.',
  keywords: ['Full Stack Developer', 'React', 'Node.js', 'TypeScript', 'Next.js', 'Pavan Gupta', 'Web Developer', 'Software Engineer'],
  authors: [{ name: 'Pavan Gupta' }],
  openGraph: {
    title: 'Pavan Gupta | Full Stack Developer',
    description: 'Building digital experiences with modern technologies',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pavan Gupta | Full Stack Developer',
    description: 'Full Stack Developer & Tech Enthusiast',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${firaCode.variable} font-sans bg-[#0a0a0a] text-gray-100 antialiased selection:bg-cyan-500/30`} suppressHydrationWarning>
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
'use client'

import { motion, Variants } from 'framer-motion'
import { ScrollReveal } from '../components/ScrollReveal'
import {
  SiReact, SiNextdotjs, SiTypescript, SiNodedotjs,
  SiPython, SiDocker, SiKubernetes,
  SiMongodb, SiPostgresql, SiRedis, SiGraphql,
  SiTailwindcss, SiGit, SiLinux, SiFigma,
  SiJavascript,
  SiCss3,
  SiHtml5,
  SiSass
} from 'react-icons/si'

import { FaAws } from 'react-icons/fa'

const technologies = [
  { name: 'React', icon: SiReact, color: '#61DAFB', category: 'Frontend' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff', category: 'Frontend' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6', category: 'Language' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933', category: 'Backend' },
  // { name: 'Python', icon: SiPython, color: '#3776AB', category: 'Language' },
  {
    name: "HTML",
    icon: SiHtml5,
    color: "#E34F26",
    category: "Language",
  },
  {
    name: "CSS",
    icon: SiCss3,
    color: "#1572B6",
    category: "Language",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
    category: "Language",
  },
  {
    name: "SASS",
    icon: SiSass,
    color: "#CC6699",
    category: "Styling",
  },
  { name: 'Docker', icon: SiDocker, color: '#2496ED', category: 'DevOps' },
  // { name: 'Kubernetes', icon: SiKubernetes, color: '#326CE5', category: 'DevOps' },
  { name: 'AWS', icon: FaAws, color: '#FF9900', category: 'Cloud' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248', category: 'Database' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791', category: 'Database' },
  { name: 'Redis', icon: SiRedis, color: '#DC382D', category: 'Database' },
  { name: 'GraphQL', icon: SiGraphql, color: '#E10098', category: 'API' },
  { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4', category: 'Frontend' },
  { name: 'Git', icon: SiGit, color: '#F05032', category: 'Tools' },
  { name: 'Linux', icon: SiLinux, color: '#FCC624', category: 'OS' },
  { name: 'Figma', icon: SiFigma, color: '#F24E1E', category: 'Design' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring", // ✅ now correctly typed
      stiffness: 100,
    },
  },
};

export const TechStack = () => {
  return (
    <section id="tech" className="py-32 relative">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Tech Stack</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Technologies I use to bring ideas to life
            </p>
          </div>
        </ScrollReveal>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6"
        >
          {technologies.map((tech) => (
            <motion.div
              key={tech.name}
              variants={itemVariants}
              whileHover={{
                scale: 1.1,
                rotate: 5,
                transition: { type: "spring", stiffness: 300 }
              }}
              className="group relative"
            >
              <div className="glass-card p-6 flex flex-col items-center gap-3 hover:bg-white/10 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20">
                <tech.icon
                  className="w-10 h-10 transition-colors duration-300"
                  style={{ color: tech.color }}
                />
                <span className="text-sm font-medium text-gray-300 group-hover:text-white">
                  {tech.name}
                </span>
                <span className="text-xs text-gray-500 font-mono">
                  {tech.category}
                </span>
              </div>

              {/* Glow Effect */}
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl"
                style={{ backgroundColor: `${tech.color}20` }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <ScrollReveal delay={0.4}>
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Years Experience', value: '5+' },
              { label: 'Projects Completed', value: '50+' },
              { label: 'Technologies', value: '20+' },
              { label: 'Code Commits', value: '1000+' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center glass-card p-6"
                whileHover={{ y: -5 }}
              >
                <div className="text-4xl font-bold text-cyan-400 mb-2 font-mono">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
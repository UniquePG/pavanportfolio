'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '../components/ScrollReveal'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

const experiences = [
  {
    id: 3,
    title: "Project Manager",
    company: "Qollabb Edutech Pvt. Ltd.",
    location: "Noida, India",
    period: "Aug 2025 - Present",
    description: "Leading development of microservices architecture and cloud-native applications. Managing team of 5 developers.",
    technologies: ["Next.js", "Node.js", "Express.js", "React.js", "Postgresql", "Redis", "AWS", "SCSS" ],
    color: "from-cyan-400 to-blue-500"
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "Hyperlink Infosystem Pvt. Ltd.",
    location: "Ahmedabad, India",
    period: "Jan 2025 - Aug 2025",
    description: "Worked On 5+ differnt Projects of different industries, Made different Admin Panels with analytics",
    technologies: ["Next.js", "React.js", "Node.js", "MySql", "PostgreSQL", "Redis", "Tailwind", "SASS"],
    color: "from-purple-400 to-pink-500"
  },
  {
    id: 1,
    title: "Full Stack Developer",
    company: "Qollabb Edutech Pvt. Ltd.",
    location: "Noida, India",
    period: "Oct 2023 - Dec 2025",
    description: "Developed responsive web applications and RESTful APIs. Migrate Full Reactjs Frontend to Nextjs and increase the SEO by 70%",
    technologies: [ "React.js", "Next.js", "Postgresql", "Redis", "Bootstrap", "SASS"],
    color: "from-orange-400 to-red-500"
  }
]

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative bg-black/50">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Experience</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              My professional journey in the tech industry
            </p>
          </div>
        </ScrollReveal>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-purple-500 to-transparent" />

          {experiences.map((exp, index) => (
            <ScrollReveal key={exp.id} delay={index * 0.2}>
              <motion.div 
                className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-cyan-400 rounded-full border-4 border-[#0a0a0a] transform -translate-x-1/2 z-10 shadow-lg shadow-cyan-500/50" />

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <motion.div 
                    className="glass-card p-6 hover:scale-105 transition-transform duration-300"
                    whileHover={{ y: -5 }}
                  >
                    <div className={`h-1 w-20 mb-4 bg-gradient-to-r ${exp.color} rounded-full`} />
                    
                    <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                    <div className="text-cyan-400 font-semibold mb-3">{exp.company}</div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </div>
                    </div>
                    
                    <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span 
                          key={tech}
                          className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-cyan-300 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
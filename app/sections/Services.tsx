'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '../components/ScrollReveal'
import { Code, Cloud, Smartphone, Database, Terminal, Palette } from 'lucide-react'

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Building scalable, high-performance web applications using modern frameworks like Next.js, React, and Node.js.",
    features: ["SPA & PWA Development", "API Development", "Microservices"]
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Architecting and deploying cloud-native applications on AWS, Azure, and Google Cloud Platform.",
    features: ["AWS Architecture", "Kubernetes", "CI/CD Pipelines"]
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Creating cross-platform mobile applications with React Native and Flutter for iOS and Android.",
    features: ["React Native", "Flutter", "Mobile APIs"]
  },
  {
    icon: Database,
    title: "Database Design",
    description: "Designing efficient database schemas and optimizing queries for PostgreSQL, MongoDB, and Redis.",
    features: ["Schema Design", "Query Optimization", "Data Migration"]
  },
  {
    icon: Terminal,
    title: "DevOps",
    description: "Implementing DevOps practices to streamline development workflows and infrastructure management.",
    features: ["Docker & K8s", "Monitoring", "Infrastructure as Code"]
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Crafting intuitive user interfaces and experiences using Figma and modern design principles.",
    features: ["Wireframing", "Prototyping", "Design Systems"]
  }
]

export const Services = () => {
  return (
    <section id="services" className="py-32 relative bg-gradient-to-b from-transparent to-black/50">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Services</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Comprehensive development solutions for your business needs
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 0.1}>
              <motion.div
                className="glass-card p-8 h-full group relative overflow-hidden"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/5 group-hover:to-purple-500/5 transition-all duration-500" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-7 h-7 text-cyan-400" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <motion.li 
                        key={feature}
                        className="flex items-center gap-2 text-sm text-gray-300"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * idx }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Corner Accent */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-colors" />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "../components/ScrollReveal";
import { ExternalLink, Github, Star } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "QR-Junction",
    description:
      "A comprehensive QR code Generation Platform where you can create any type of Qr code like Social media links, Contacts, Wifi, Whatsapp Etc.",
    image: "/Projects/qrjunction.png",
    // image: "bg-gradient-to-br from-purple-600 to-blue-600",
    tags: ["Next.js", "TailwindCss", "TypeScript"],
    github: "https://github.com/UniquePG/qr-junction",
    demo: "https://www.qrjunction.in/",
    stars: 128,
  },
  {
    title: "My-Vault",
    description:
      "A Advanced Password Manager Web Application to securely store and manage your passwords with end-to-end encryption.",
    image: "/Projects/myvault.png",
    // image: "bg-gradient-to-br from-cyan-600 to-teal-600",
    tags: ["Next.js", "Node.js", "Express.js", "TailwindCss", "MongoDB"],
    github: "https://github.com/UniquePG/my-vault",
    demo: "https://my-vault-eta.vercel.app/",
    stars: 85,
  },
  {
    title: "Study Pulse",
    description:
      "A Learning Management System (LMS) that offers course management, student tracking, and interactive learning tools for educational institutions.",
    image: "/Projects/studypulse.png",
    // image: "bg-gradient-to-br from-orange-600 to-red-600",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "TailwindCss"],
    github: "https://github.com/UniquePG/lms-frontend",
    demo: "https://lms-frontend-peach.vercel.app/",
    stars: 256,
  },
  {
    title: "PokeDex",
    description:
      "A Pokedex application that provides detailed information about various Pokémon, including their stats, abilities, and evolutions, with interactive visualizations.",
    image: "/Projects/pokedex.png",
    // image: "bg-gradient-to-br from-green-600 to-emerald-600",
    tags: ["HTML", "CSS", "JavaScript", "API", "TailwindCss"],
    github: "https://github.com/UniquePG/pokedex",
    demo: "https://pokedex-seven-plum.vercel.app/",
    stars: 167,
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Featured Projects</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Some of my recent work that showcases my skills
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.1}>
              <motion.div
                className="group relative glass-card overflow-hidden"
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Project Image */}
                <div className="h-48 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10" />

                  <motion.div
                    className="absolute inset-0"
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-fill"
                      priority
                    />
                  </motion.div>
                </div>

                {/* <div className='absolute top-0 left-0 w-full h-full z-0'>
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    width={400} 
                    height={200} 
                    className="w-full h-full object-cover pointer-events-none"
                  />
                </div> */}

                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    {/* <div className="flex items-center gap-1 text-yellow-400 text-sm">
                      <Star className="w-4 h-4 fill-current" />
                      {project.stars}
                    </div> */}
                  </div>

                  <p className="text-gray-400 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <motion.a
                      href={project.github}
                      className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </motion.a>
                    <motion.a
                      href={project.demo}
                      className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </motion.a>
                  </div>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-2 border-cyan-500/0 group-hover:border-cyan-500/50 rounded-xl transition-colors pointer-events-none" />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4}>
          <div className="text-center mt-12">
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 hover:border-cyan-400 hover:text-cyan-400 rounded-lg transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-5 h-5" />
              View More on GitHub
            </motion.a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

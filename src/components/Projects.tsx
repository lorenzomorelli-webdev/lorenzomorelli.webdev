'use client';

import { motion } from 'framer-motion';

const projects = [
  {
    title: "Portfolio WebGL",
    description: "Portfolio interattivo con effetti 3D e animazioni WebGL per un'esperienza utente immersiva.",
    tech: ["React", "Next.js", "WebGL", "Framer Motion"],
    status: "In sviluppo"
  },
  {
    title: "SaaS Dashboard",
    description: "Dashboard completa per gestione dati con grafici interattivi e real-time updates.",
    tech: ["React", "TypeScript", "Chart.js", "API REST"],
    status: "Completato"
  },
  {
    title: "E-commerce Platform",
    description: "Piattaforma e-commerce moderna con carrello, pagamenti e gestione inventario.",
    tech: ["Next.js", "Stripe", "Prisma", "PostgreSQL"],
    status: "Completato"
  }
];

export default function Projects() {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-12 text-center"
        >
          Progetti
        </motion.h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-gray-800/50 rounded-lg p-6 border border-gray-700 hover:border-gray-500 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  project.status === 'Completato' 
                    ? 'bg-green-900 text-green-300' 
                    : 'bg-yellow-900 text-yellow-300'
                }`}>
                  {project.status}
                </span>
              </div>
              
              <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
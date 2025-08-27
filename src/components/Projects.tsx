'use client';

import { motion } from 'framer-motion';

const projects = [
  {
    title: "WebGL Portfolio",
    description: "Interactive portfolio with 3D effects and WebGL animations for an immersive user experience.",
    tech: ["React", "Next.js", "WebGL", "Framer Motion"],
    status: "In development"
  },
  {
    title: "SaaS Dashboard",
    description: "Complete dashboard for data management with interactive charts and real-time updates.",
    tech: ["React", "TypeScript", "Chart.js", "REST API"],
    status: "Completed"
  },
  {
    title: "E-commerce Platform",
    description: "Modern e-commerce platform with cart, payments, and inventory management.",
    tech: ["Next.js", "Stripe", "Prisma", "PostgreSQL"],
    status: "Completed"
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
          className="font-display text-4xl md:text-5xl font-bold mb-12 text-center"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-lg p-6 border border-gray-200 hover:border-gray-300 transition-all duration-300 shadow-md hover:shadow-xl"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                <span className={`text-xs px-2 py-1 rounded-full ${project.status === 'Completed'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
                  }`}>
                  {project.status}
                </span>
              </div>

              <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded"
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
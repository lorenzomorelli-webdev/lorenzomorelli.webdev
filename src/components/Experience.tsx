'use client';

import { motion } from 'framer-motion';

const experiences = [
  {
    title: "Frontend Engineer",
    company: "Attuale",
    period: "2023 - Presente",
    description: "Sviluppo di applicazioni web moderne con React, Next.js e TypeScript. Focus su performance, UX e tecnologie innovative."
  },
  {
    title: "SaaS Developer",
    company: "Precedente",
    period: "2022 - 2023",
    description: "Sviluppo di soluzioni SaaS scalabili, integrazione di API e ottimizzazione delle performance applicative."
  },
  {
    title: "Web Developer",
    company: "Inizio carriera",
    period: "2021 - 2022",
    description: "Primi passi nel mondo dello sviluppo web, apprendimento delle tecnologie fondamentali e best practices."
  }
];

export default function Experience() {
  return (
    <section className="py-20 px-6 bg-gray-900/50">
      <div className="container mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-12 text-center"
        >
          Esperienza
        </motion.h2>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-gray-800/50 rounded-lg p-6 border border-gray-700"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                <span className="text-gray-400 text-sm">{exp.period}</span>
              </div>
              <p className="text-gray-300 mb-2 font-medium">{exp.company}</p>
              <p className="text-gray-400 leading-relaxed">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
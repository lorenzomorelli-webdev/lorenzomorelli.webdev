'use client';

import { motion } from 'framer-motion';

const experiences = [
  {
    title: "Frontend Engineer",
    company: "Current",
    period: "2023 - Present",
    description: "Developing modern web applications with React, Next.js, and TypeScript. Focus on performance, UX, and innovative technologies."
  },
  {
    title: "SaaS Developer",
    company: "Previous",
    period: "2022 - 2023",
    description: "Developed scalable SaaS solutions, integrated APIs, and optimized application performance."
  },
  {
    title: "Web Developer",
    company: "Career Start",
    period: "2021 - 2022",
    description: "First steps into the world of web development, learning fundamental technologies and best practices."
  }
];

export default function Experience() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="container mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-5xl font-bold mb-12 text-center"
        >
          Experience
        </motion.h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">{exp.title}</h3>
                <span className="text-gray-500 text-sm">{exp.period}</span>
              </div>
              <p className="text-gray-700 mb-2 font-medium">{exp.company}</p>
              <p className="text-gray-600 leading-relaxed">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
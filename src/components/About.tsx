'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-5xl font-bold mb-12 text-center"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-gray-700 leading-relaxed space-y-6"
        >
          <p>
            I am a Frontend Engineer with an engineering background and a passion for modern web development.
            With 2 years of experience in web development and 1 year as a SaaS developer, I specialize in
            creating modern and high-performance user interfaces.
          </p>

          <p>
            My experience ranges from React and Next.js to more advanced technologies like WebGL and 3D graphics.
            I love exploring new technologies and creating engaging digital experiences that combine functionality
            and design.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'WebGL', 'Node.js', 'Git'].map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gray-200 text-gray-800 rounded-lg p-3 text-center text-sm font-medium"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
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
          className="text-4xl md:text-5xl font-bold mb-12 text-center"
        >
          Chi sono
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-gray-300 leading-relaxed space-y-6"
        >
          <p>
            Sono un Frontend Engineer con un background da ingegnere e una passione per lo sviluppo web moderno. 
            Con 2 anni di esperienza nel web development e 1 anno come SaaS developer, mi specializzo nella 
            creazione di interfacce utente moderne e performanti.
          </p>
          
          <p>
            La mia esperienza spazia da React e Next.js alle tecnologie più avanzate come WebGL e grafica 3D. 
            Amo esplorare nuove tecnologie e creare esperienze digitali coinvolgenti che uniscono funzionalità 
            e design.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'WebGL', 'Node.js', 'Git'].map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gray-800 rounded-lg p-3 text-center text-sm font-medium"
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
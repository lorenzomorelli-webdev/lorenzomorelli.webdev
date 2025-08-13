'use client';

import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section className="py-20 px-6 bg-gray-900/50">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-8"
        >
          Lavoriamo insieme
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
        >
          Sono sempre interessato a nuove opportunità e progetti stimolanti. 
          Contattami per discutere della tua prossima idea!
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <a
            href="mailto:lorenzo@example.com"
            className="px-8 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors"
          >
            Invia una email
          </a>
          
          <div className="flex gap-4">
            <a
              href="https://linkedin.com/in/lorenzo-morelli"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/lorenzo-morelli"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition-colors"
            >
              GitHub
            </a>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 pt-8 border-t border-gray-700 text-gray-400 text-sm"
        >
          <p>&copy; 2025 Lorenzo Morelli. Tutti i diritti riservati.</p>
        </motion.div>
      </div>
    </section>
  );
}
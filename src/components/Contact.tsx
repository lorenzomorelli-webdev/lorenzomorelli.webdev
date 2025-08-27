'use client';

import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section className="py-20 px-6 bg-gray-100 w-full">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-5xl font-bold mb-8"
        >
          Let&apos;s Work Together
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-700 mb-12 max-w-2xl mx-auto"
        >
          I&apos;m always interested in new opportunities and exciting projects.
          Contact me to discuss your next idea!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <a
            href="mailto:lorenzo@example.com"
            className="px-8 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors"
          >
            Send an Email
          </a>

          <div className="flex gap-4">
            <a
              href="https://linkedin.com/in/lorenzo-morelli"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-gray-800 text-gray-800 font-semibold rounded-lg hover:bg-gray-800 hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/lorenzo-morelli"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-gray-800 text-gray-800 font-semibold rounded-lg hover:bg-gray-800 hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 pt-8 border-t border-gray-200 text-gray-500 text-sm"
        >
          <p>&copy; 2025 Lorenzo Morelli. All rights reserved.</p>
        </motion.div>
      </div>
    </section>
  );
}
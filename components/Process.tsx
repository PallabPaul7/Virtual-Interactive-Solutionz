"use client";

import { motion } from "framer-motion";

const steps = ["Discover", "Design", "Develop", "Deploy"];

export default function Process() {
  return (
    <section className="py-24 px-6 bg-gray-50 dark:bg-zinc-950 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <motion.h3
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center text-blue-600 mb-16"
        >
          Our Process
        </motion.h3>

        {/* Steps */}
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-10">

          {steps.map((step, index) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="relative group flex flex-col items-center"
            >
              {/* Circle */}
              <div
                className="w-20 h-20 flex items-center justify-center 
                rounded-full bg-blue-600 text-white font-bold text-lg
                shadow-lg group-hover:scale-110 
                transition-all duration-300"
              >
                {index + 1}
              </div>

              {/* Step Name */}
              <div
                className="mt-4 px-6 py-3 rounded-xl bg-white dark:bg-zinc-800 
                border border-blue-100 dark:border-zinc-700
                text-gray-800 dark:text-gray-200
                font-medium shadow-md 
                group-hover:shadow-xl group-hover:-translate-y-2
                transition-all duration-300"
              >
                {step}
              </div>

              {/* Connector Line (Desktop Only) */}
              {index !== steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-full w-24 h-1 bg-blue-300"></div>
              )}
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

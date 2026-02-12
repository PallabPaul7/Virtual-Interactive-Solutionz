"use client";

import { motion } from "framer-motion";
import {
  Flame,
  Target,
  ShieldCheck,
  TrendingUp,
  Globe,
  Zap,
} from "lucide-react";

const values = [
  {
    title: "Passion",
    desc: "When you are passionate you are persuasive not just to finish a task but to outperform every time you deliver a task.",
    icon: Flame,
  },
  {
    title: "Commitment",
    desc: "Your work is our commitment. We succeed when our clients succeed.",
    icon: Target,
  },
  {
    title: "Integrity",
    desc: "An uncompromising commitment to core values makes us accountable and reliable.",
    icon: ShieldCheck,
  },
  {
    title: "Progress",
    desc: "We believe in reinventing ourselves and continuously redefining what we can achieve.",
    icon: TrendingUp,
  },
  {
    title: "Boundaryless",
    desc: "Creativity has no limits and infinite possibilities for creating innovative solutions.",
    icon: Globe,
  },
  {
    title: "Agility",
    desc: "We adapt quickly and focus sharply on specific client goals with flexibility.",
    icon: Zap,
  },
];

const projects = [
  {
    icon: "🎓",
    title: "Education Technology",
    subtitle: "E-Learning Platform",
    desc: "Custom learning management system with interactive modules.",
  },
  {
    icon: "📱",
    title: "Mobile Solutions",
    subtitle: "Mobile App Development",
    desc: "Cross-platform application for enhanced productivity.",
  },
  {
    icon: "🤖",
    title: "Artificial Intelligence",
    subtitle: "AI-Powered Analytics",
    desc: "Machine learning solution for business intelligence.",
  },
  {
    icon: "🌐",
    title: "Internet of Things",
    subtitle: "IoT Smart Solutions",
    desc: "Connected devices ecosystem for smart operations.",
  },
  {
    icon: "☁️",
    title: "Cloud Solutions",
    subtitle: "SaaS Platform",
    desc: "Scalable cloud-based business management platform.",
  },
  {
    icon: "🥽",
    title: "Virtual Reality",
    subtitle: "VR Training Module",
    desc: "Immersive training experience for corporate learning.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-white dark:bg-zinc-900 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">

        {/* ABOUT HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h3 className="text-4xl font-bold text-blue-600 mb-4">
            About Us
          </h3>

          <h4 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
            Who Are We?
          </h4>

          <p className="max-w-3xl mx-auto text-gray-600 dark:text-gray-300">
            In this era of technological advancement and global connectivity,
            Virtual Interactive Solutionz excels in providing both custom and
            readymade e-learning solutions. Our personalized learning and
            bespoke educational content empower and ensure your success.
          </p>
        </motion.div>

        {/* CORE VALUES */}
        <div className="mb-24">
          <h4 className="text-3xl font-bold text-center text-blue-600 mb-14">
            Our Core Values
          </h4>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="p-8 rounded-2xl bg-blue-50 dark:bg-zinc-800 
                  hover:shadow-2xl hover:-translate-y-3 
                  transition-all duration-500"
                >
                  <div className="mb-4 text-blue-600">
                    <Icon size={40} />
                  </div>

                  <h5 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                    {value.title}
                  </h5>

                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {value.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* PROJECT PORTFOLIO */}
        <div className="mb-24">
          <div className="text-center mb-14">
            <h4 className="text-3xl font-bold text-blue-600 mb-4">
              Our Project Portfolio
            </h4>

            <p className="max-w-3xl mx-auto text-gray-600 dark:text-gray-300">
              Explore our comprehensive gallery of past projects to see the scope
              and quality of our work. Each case study highlights our creative
              process and innovative solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-white dark:bg-zinc-800 
                border border-blue-100 dark:border-zinc-700
                hover:shadow-2xl hover:-translate-y-3 
                transition-all duration-500"
              >
                <div className="text-4xl mb-4">{project.icon}</div>

                <h5 className="text-lg font-semibold text-blue-600 mb-2">
                  {project.title}
                </h5>

                <h6 className="font-medium text-gray-900 dark:text-white mb-3">
                  {project.subtitle}
                </h6>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {project.desc}
                </p>

                <button className="text-blue-600 font-medium hover:underline">
                  View Project →
                </button>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-14">
            <button className="px-10 py-3 rounded-xl bg-blue-600 text-white 
            hover:bg-blue-700 transition-all duration-300 shadow-lg">
              View All Projects
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

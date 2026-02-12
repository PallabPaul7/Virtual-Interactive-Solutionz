"use client";

import {
  Code2,
  Smartphone,
  Layers,
  Cloud,
  Cpu,
  Brain,
} from "lucide-react";

const services = [
  {
    title: "Software Development",
    desc: "We provide custom software development services to create tailored solutions that meet unique business needs and streamline operations.",
    icon: Code2,
  },
  {
    title: "App Development",
    desc: "Our app development services focus on creating intuitive, responsive mobile applications designed to enhance user experience and business productivity.",
    icon: Smartphone,
  },
  {
    title: "Platform Development",
    desc: "We build scalable, secure, and user-friendly platforms to support digital learning, collaboration, and business operations.",
    icon: Layers,
  },
  {
    title: "SaaS Solutions",
    desc: "We offer cloud-based SaaS solutions that provide scalable, cloud-based software to improve efficiency and reduce operational costs.",
    icon: Cloud,
  },
  {
    title: "IOT Solutions",
    desc: "We help organizations leverage IoT to connect devices, streamline processes, and create smart environments.",
    icon: Cpu,
  },
  {
    title: "AI/ML Services",
    desc: "Our AI/ML services empower businesses to harness artificial intelligence and machine learning to optimize operations and predict trends.",
    icon: Brain,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 px-6 bg-gray-50 dark:bg-zinc-900 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">

        {/* Top Tagline */}
        <p className="text-blue-600 font-semibold text-center mb-3 tracking-wide">
          We Provide
        </p>

        {/* Main Heading */}
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">
          Our Services
        </h3>

        {/* Subtitle */}
        <p className="text-center text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
          Comprehensive solutions designed to transform your business and drive innovation
        </p>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-white dark:bg-zinc-800 
                border border-gray-200 dark:border-zinc-700
                hover:-translate-y-3 hover:shadow-2xl
                transition-all duration-500 ease-in-out"
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 flex items-center justify-center 
                  rounded-xl bg-blue-100 dark:bg-blue-500/20
                  mb-6 group-hover:bg-blue-600 transition-colors duration-300"
                >
                  <Icon
                    size={28}
                    className="text-blue-600 group-hover:text-white transition-colors duration-300"
                  />
                </div>

                {/* Title */}
                <h4 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                  {service.title}
                </h4>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed text-sm">
                  {service.desc}
                </p>

                {/* Button */}
                <button
                  className="font-medium text-blue-600 
                  flex items-center gap-2
                  group-hover:gap-4 transition-all duration-300"
                >
                  Learn more
                  <span className="transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

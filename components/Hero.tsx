"use client";

import ThemeToggle from "./ThemeToggle";

export default function Hero() {
  return (
    <section className="py-28 px-6 bg-white dark:bg-zinc-900 transition-colors duration-500">

     

      <div className="max-w-6xl mx-auto text-center">

        {/* Tagline */}
        <p className="text-sm uppercase tracking-widest text-white mb-4">
          Innovative Ideas
        </p>

        {/* Company Name */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="text-blue-700 dark:text-blue-400">
            Virtual Interactive
          </span>{" "}
          <br />
          <span className="text-white">
            Solutionz Pvt. Ltd.
          </span>
        </h1>

        {/* Smaller Heading */}
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-white">
          Transforming Ideas Into Digital Marketing Solutions
        </h2>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-white mb-12">
          We build scalable, result-driven digital marketing and modern software
          solutions for growing businesses.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-6 flex-wrap mb-20">

          <button className="px-8 py-3 rounded-md font-semibold text-white 
          bg-blue-600 hover:bg-blue-700 
          transform hover:scale-105 active:scale-95 
          transition-all duration-300 shadow-lg">
            Get Started
          </button>

          <button className="px-8 py-3 rounded-md font-semibold border-2 
          border-blue-600 text-blue-600 
          hover:bg-blue-600 hover:text-white 
          transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md">
            View Video
          </button>

        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              72000+
            </h3>
            <p className="text-white">
              Total Project Hours Delivered
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              114000+
            </h3>
            <p className="text-white">
              Happy Learners & Clients
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              4+
            </h3>
            <p className="text-white">
              Verified Client Testimonials
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

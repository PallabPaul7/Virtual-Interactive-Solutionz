"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      emoji: "👩‍💼",
      text: "Working with VIS was a pleasure. They were not only responsive and attentive but also proactive in suggesting enhancements that made a real difference. The end product was fantastic, and the process was seamless.",
      name: "HR Professional",
      role: "HR",
    },
    {
      emoji: "📈",
      text: "When we approached Virtual Interactive Solutionz, our expectations were high, and VIS exceeded them. The speed and quality of their work blew us away. A genuine game-changer.",
      name: "Marketing Executive",
      role: "CMO",
    },
    {
      emoji: "🧑‍💻",
      text: "I'm in awe of the efficiency and expertise VIS brought to our project. They turned our ideas into a polished final product quickly and flawlessly.",
      name: "Admin Professional",
      role: "Administrative Assistant",
    },
    {
      emoji: "📊",
      text: "Virtual Interactive Solutionz expedited our project timeline without sacrificing quality. Attention to detail was evident in every pixel delivered.",
      name: "Business Analyst",
      role: "Business Analyst",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 px-6 bg-blue-50 dark:bg-zinc-950 transition-colors duration-500">
      <div className="max-w-4xl mx-auto text-center relative">

        {/* Heading */}
        <h3 className="text-3xl md:text-4xl font-bold mb-16 text-blue-600 dark:text-blue-400">
          Happy Words From Happy Customers
        </h3>

        {/* Slider */}
        <div className="relative overflow-hidden">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ease-in-out
              ${
                index === current
                  ? "opacity-100 translate-x-0 relative"
                  : "opacity-0 translate-x-full absolute top-0 left-0 w-full"
              }`}
            >
              <div
                className="p-10 rounded-2xl bg-white dark:bg-zinc-900
                shadow-xl border border-blue-100 dark:border-zinc-800
                hover:shadow-2xl transition duration-500"
              >
                <div className="text-4xl mb-6">
                  {item.emoji}
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                  "{item.text}"
                </p>

                <h4 className="font-semibold text-lg text-blue-600 dark:text-blue-400">
                  {item.name}
                </h4>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.role}
                </p>
              </div>
            </div>
          ))}

          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 
            bg-white dark:bg-zinc-900 
            p-3 rounded-full shadow-lg 
            hover:scale-110 hover:bg-blue-100 dark:hover:bg-zinc-800
            transition duration-300"
          >
            <ChevronLeft className="text-blue-600 dark:text-blue-400" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 
            bg-white dark:bg-zinc-900 
            p-3 rounded-full shadow-lg 
            hover:scale-110 hover:bg-blue-100 dark:hover:bg-zinc-800
            transition duration-300"
          >
            <ChevronRight className="text-blue-600 dark:text-blue-400" />
          </button>

        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                current === index
                  ? "bg-blue-600 scale-125"
                  : "bg-blue-200 dark:bg-zinc-700"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

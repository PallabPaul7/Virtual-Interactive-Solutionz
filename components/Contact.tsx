"use client";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-6 bg-blue-50 dark:bg-zinc-950 transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-4 text-blue-600 dark:text-blue-400">
          Contact Us
        </h3>

        <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
          We’ll respond to you within an hour during business hours.
        </p>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Form */}
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-500">
            <h4 className="text-xl font-semibold mb-6 text-blue-600 dark:text-blue-400">
              Get In Touch
            </h4>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="border border-blue-200 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-zinc-800 dark:border-zinc-700 transition duration-300"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="border border-blue-200 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-zinc-800 dark:border-zinc-700 transition duration-300"
              />
            </div>

            <input
              type="text"
              placeholder="Your Number"
              className="border border-blue-200 p-3 w-full rounded-lg mt-4 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-zinc-800 dark:border-zinc-700 transition duration-300"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="border border-blue-200 p-3 w-full rounded-lg mt-4 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-zinc-800 dark:border-zinc-700 transition duration-300"
            />

            <input
              type="text"
              placeholder="Company Name"
              className="border border-blue-200 p-3 w-full rounded-lg mt-4 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-zinc-800 dark:border-zinc-700 transition duration-300"
            />

            <textarea
              rows="4"
              placeholder="Additional Message"
              className="border border-blue-200 p-3 w-full rounded-lg mt-4 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-zinc-800 dark:border-zinc-700 transition duration-300"
            ></textarea>

            <button className="mt-6 w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 rounded-lg font-semibold hover:scale-105 hover:from-blue-700 hover:to-blue-600 transition duration-300 shadow-md hover:shadow-xl">
              Say Hello 🚀
            </button>
          </div>

          {/* Contact Info */}
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-500">
            <h4 className="text-xl font-semibold mb-6 text-blue-600 dark:text-blue-400">
              Reach Out To Us
            </h4>

            <p className="mb-2">
              <strong>Enquiries:</strong> info@visolutionz.com
            </p>

            <p className="mb-4">
              <strong>Working Hours:</strong> 10:00 AM - 7:00 PM (IST)
            </p>

            <h5 className="font-semibold mt-6 mb-2 text-blue-600 dark:text-blue-400">
              Corporate Office
            </h5>

            <p className="text-sm mb-4 text-gray-600 dark:text-gray-400">
              2nd Floor, Pratidin Store, Patharghata Road, Motajote,
              Behind Lexicon Auto, Matigara, West Bengal - 734010
            </p>

            <p className="text-sm mb-2">
              <strong>Phone:</strong> +91 6296 349 395
            </p>

            <p className="text-sm">
              <strong>Mail:</strong> info@visolutionz.com
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

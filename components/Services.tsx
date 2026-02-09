const services = [
  "Web Development",
  "Mobile Applications",
  "UI/UX Design",
  "Cloud Solutions",
]

export default function Services() {
  return (
    <section id="services" className="py-20 px-6 bg-gray-50 dark:bg-zinc-900">
      <h3 className="text-3xl font-semibold text-center mb-12">
        Our Services
      </h3>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {services.map(service => (
          <div
            key={service}
            className="border p-6 rounded-lg text-center hover:shadow-md transition"
          >
            {service}
          </div>
        ))}
      </div>
    </section>
  )
}

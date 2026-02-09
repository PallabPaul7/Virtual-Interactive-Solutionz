const steps = ["Discover", "Design", "Develop", "Deploy"]

export default function Process() {
  return (
    <section className="py-20 px-6 bg-gray-50 dark:bg-zinc-900">
      <h3 className="text-3xl font-semibold text-center mb-12">
        Our Process
      </h3>

      <div className="flex flex-col md:flex-row gap-6 justify-center">
        {steps.map(step => (
          <div
            key={step}
            className="border px-6 py-4 rounded text-center w-40"
          >
            {step}
          </div>
        ))}
      </div>
    </section>
  )
}

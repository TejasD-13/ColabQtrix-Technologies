interface Testimonial {
  quote: string
  author: string
}

const testimonials: Testimonial[] = [
  {
    quote:
      "ColabQtrix provided us with expert technology consultancy that was both strategic and actionable. Their insights helped us make confident, future-ready decisions aligned with our business goals.",
    author: "Researcher",
  },
  {
    quote:
      "The technical support team at ColabQtrix is incredibly responsive and solution-oriented. Every query was resolved swiftly with clear communication and professionalism.",
    author: "Academician",
  },
  {
    quote:
      "Their AMC services have ensured our systems run smoothly with zero downtime. Regular updates, monitoring, and preventive maintenance have added great value to our operations.",
    author: "Education Institute",
  },
]

const Testimonials = () => {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">

          <span className="px-4 py-1.5 bg-green-100 text-green-800 text-xs font-semibold rounded-lg">
            TESTIMONIALS
          </span>

          <h2 className="text-4xl font-semibold text-gray-900 mt-4">
            What Our Users Are Saying
          </h2>

          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Real Stories of Success and Satisfaction from Our Diverse Community
          </p>

        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-[#f7f7f7] border border-gray-200 rounded-2xl p-8 text-gray-600 leading-relaxed"
            >

              <p className="mb-6">{t.quote}</p>

              <p className="font-semibold text-gray-900">
                {t.author}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Testimonials
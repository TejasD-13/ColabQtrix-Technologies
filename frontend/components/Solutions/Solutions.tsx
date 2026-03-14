import Image from "next/image"

interface Step {
  number: number
  title: string
  description: string
}

const steps: Step[] = [
  {
    number: 1,
    title: "Connect with Us",
    description:
      "Reach out via our website or contact form. Our team will assess your requirements and schedule a free consultation to understand your business goals.",
  },
  {
    number: 2,
    title: "Tailor the Solution",
    description:
      "Based on your needs, we design a solution roadmap. Whether it's a web app, cloud platform, or IT consultancy, we align it with your objectives using agile methodology.",
  },
  {
    number: 3,
    title: "Build & Integrate",
    description:
      "Our expert developers, designers, and analysts build and deploy the solution ensuring high performance, secure architecture, and seamless integration with your ecosystem.",
  },
  {
    number: 4,
    title: "Support & Grow",
    description:
      "We don’t stop at delivery. Our post-deployment support, AMC services, and R&D consultancy help you evolve, optimize, and innovate continuously.",
  },
]

const Solutions = () => {
  return (
    <section id="solutions" className="py-20 md:py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-20">

          <span className="px-4 py-1.5 bg-green-100 text-green-800 text-xs font-semibold rounded-lg">
            HOW IT WORKS
          </span>

          <h2 className="text-4xl font-semibold text-gray-900 mt-4">
            How It Works
          </h2>

        </div>

        {/* Steps container */}
        <div className="relative grid grid-cols-2 md:grid-cols-4 gap-16 text-center">

          {/* CONNECTOR 1 */}
          <svg
            className="hidden md:block absolute top- left-[13%] w-[20%]"
            viewBox="0 0 200 60"
          >
            <path
              d="M0 40 Q100 0 200 40"
              stroke="#2f5f5b"
              strokeWidth="2"
              strokeDasharray="6 8"
              fill="none"
            />
          </svg>

          {/* CONNECTOR 2 */}
          <svg
            className="hidden md:block absolute top-10 left-[38%] w-[20%]"
            viewBox="0 0 200 60"
          >
            <path
              d="M0 20 Q100 60 200 20"
              stroke="#2f5f5b"
              strokeWidth="2"
              strokeDasharray="6 8"
              fill="none"
            />
          </svg>

          {/* CONNECTOR 3 */}
          <svg
            className="hidden md:block absolute top left-[63%] w-[20%]"
            viewBox="0 0 200 60"
          >
            <path
              d="M0 40 Q100 0 200 40"
              stroke="#2f5f5b"
              strokeWidth="2"
              strokeDasharray="6 8"
              fill="none"
            />
          </svg>

          {steps.map((step) => (
            <div key={step.number} className="flex flex-col items-center">

              {/* Circle */}
              <div className="w-16 h-16 rounded-full bg-[#2f5f5b] text-white flex items-center justify-center text-xl font-semibold mb-6 relative z-10">
                {step.number}
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-[15px] leading-relaxed max-w-xs">
                {step.description}
              </p>

            </div>
          ))}

        </div>

      </div>

     
     {/* Bottom Decorative Image */}
<div className="max-w-6xl mx-auto mt-24 px-6 flex justify-center">
  <Image
    src="/images/End_howitworks.png"
    alt="End How It Works"
    width={1200}
    height={260}
    className="w-full max-w-5xl rounded-2xl"
  />
</div>
    </section>
    
  )
}

export default Solutions
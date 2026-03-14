import { Code2, BarChart3, HeadphonesIcon, ShieldCheck } from "lucide-react"

interface Feature {
  icon: React.ReactNode
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: <Code2 size={22} className="text-[#2f5f5b]" />,
    title: "End-to-End Software Solutions",
    description:
      "Custom web and mobile application development using modern frameworks and agile methodologies.",
  },
  {
    icon: <BarChart3 size={22} className="text-[#2f5f5b]" />,
    title: "Business & Digital Strategy Consulting",
    description:
      "Market research, competitor benchmarking, tech-stack audits, and digital transformation roadmaps.",
  },
  {
    icon: <HeadphonesIcon size={22} className="text-[#2f5f5b]" />,
    title: "Post-Deployment Support & AMC",
    description:
      "Continuous support, updates, monitoring, and performance optimization after go-live.",
  },
  {
    icon: <ShieldCheck size={22} className="text-[#2f5f5b]" />,
    title: "R&D and Technology Consultancy",
    description:
      "Research-backed product ideation, solution architecture, innovation reports, and feasibility studies.",
  },
]

const Services = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Rounded background container */}
        <div className="bg-[#eef2ef] rounded-3xl p-14">

          <div className="grid lg:grid-cols-3 gap-14">

            {/* LEFT TEXT */}
            <div className="lg:col-span-1">
              <h2 className="text-4xl font-semibold text-gray-900 mb-6">
                Why Choose us
              </h2>

              <p className="text-gray-600 leading-relaxed text-[16px]">
                At ColabQtrix Technologies LLP, we deliver more than just technology — we 
                deliver transformation. By combining software development, research, and
                 business strategy, we build scalable, client-focused solutions. From MVPs 
                 to enterprise-grade platforms, we bring agility, technical depth, and post-deployment
                support that ensures long-term success. Our AMC and optimization services keep your
                systems secure and high-performing, while our R&D consultancy empowers you to validate 
                ideas and drive innovation. Choose ColabQtrix for collaboration, innovation, and results — where 
                your vision becomes real, scalable impact.
              </p>
            </div>

            {/* RIGHT FEATURES */}
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-10">

              {features.map((feature, index) => (
                <div key={index} className="flex flex-col gap-4">

                  {/* Icon circle */}
                  <div className="w-14 h-14 rounded-full bg-[#d7e6d8] flex items-center justify-center">
                    {feature.icon}
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold text-gray-900 text-lg">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-[15px] leading-relaxed">
                    {feature.description}
                  </p>

                </div>
              ))}

            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Services
import Image from "next/image"
import { CheckCircle2 } from "lucide-react"

interface AboutProps {
  sectionLabel?: string
}

const missionPoints = [
  "To deliver user-centric designs, intuitive platforms, and high-performance applications that drive operational excellence.",
  "To provide expert IT and research consultancy that fosters innovation and supports sustainable digital growth.",
  "To continuously explore emerging technologies and transform them into practical, scalable business solutions.",
  "To collaborate with clients as long-term partners, delivering value through transparency, quality, and technological foresight.",
]

const keyValues = [
  "Innovation",
  "Security",
  "User-Centric Design",
  "Transparency",
  "Empowerment",
]

const About: React.FC<AboutProps> = ({
  sectionLabel = "ABOUT US",
}) => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-start">

        {/* LEFT SIDE */}
        <div className="flex flex-col gap-8">

          {/* Image */}
          <div className="relative w-full h-[320px] rounded-2xl overflow-hidden">
            <Image
              src="/images/about_2-min.png"
              alt="Technology"
              fill
              className="object-cover"
            />
          </div>

          {/* Vision + Mission Card */}
          <div className="bg-[#2b6461] rounded-2xl p-10 text-white shadow-lg">

            {/* Vision */}
            <div className="mb-8">
              <p className="text-[12px] font-semibold tracking-[0.12em] text-[#f3e6c5] mb-4 uppercase">
                VISION STATEMENT
              </p>

              <p className="text-[18px] leading-relaxed text-white/90">
                To be a global catalyst for digital innovation by delivering 
                intelligent, reliable, and future-ready technology solutions that
                empower businesses and accelerate transformation.
              </p>
            </div>


            {/* Mission */}
            <div>
              <p className="text-[12px] font-semibold tracking-[0.12em] text-[#f3e6c5] mb-4 uppercase">
                MISSION STATEMENT
              </p>

              <ul className="space-y-4">
                {missionPoints.map((point, index) => (
                  <li key={index} className="text-[16px] leading-relaxed text-white/90">
                    {point}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div>

          {/* Badge */}
          <div className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-4 py-2 rounded-lg mb-6">
            {sectionLabel}
          </div>

          {/* Heading */}
          <h2 className="text-[36px] md:text-[44px] font-semibold text-gray-900 leading-tight mb-6">
            We provide prompt, personal, and reliable support to every client.
          </h2>

          {/* Description */}
          <div className="space-y-6 text-gray-600 leading-relaxed text-[16px]">

            <p>
              ColabQtrix Technologies is a forward-thinking technology firm committed to delivering cutting-edge software solutions, cloud-based platforms, and comprehensive IT and business consultancy services. Established with a vision to bridge the gap between innovation and practical implementation, we specialize in creating intelligent digital systems that are scalable, secure, and user-focused. Our team brings together expertise across software development, web and mobile application design, UI/UX engineering, cloud infrastructure, and IT tool integration. Whether it's building custom applications or optimizing existing systems, we ensure that every solution is tailored to our client’s unique operational needs and long-term goals.
            </p>

            <p>
              At ColabQtrix, we believe that technology should not only serve a function but also enhance business value. That’s why we integrate Research & Development (R&D) at the heart of our process. Our consultancy services extend beyond development, offering businesses strategic guidance on leveraging the latest in AI, cloud, automation, and data technologies to stay ahead in a competitive landscape. We are also proud to offer Annual Maintenance Contracts (AMCs) and post-deployment technical support, ensuring sustained performance and proactive issue resolution.
            </p>

            <p>
              We aim to empower businesses to scale, transform, and lead in the digital era through high-impact solutions and expert consultancy.
            </p>

          </div>

          {/* Key Values */}
          <div className="mt-10">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">
              Key Values and Vision
            </h4>

            <div className="flex flex-wrap gap-4">
              {keyValues.map((value, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-gray-700"
                >
                  <CheckCircle2
                    size={18}
                    className="text-teal-700"
                    fill="#2b6461"
                    color="white"
                  />
                  <span className="text-sm font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About
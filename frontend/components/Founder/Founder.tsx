import type { FC } from "react"
import Image from "next/image"

interface FounderProps {
  sectionLabel?: string
  message?: string
  founderName?: string
  founderTitle?: string
  founderImageSrc?: string
}

const Founder: FC<FounderProps> = ({
  sectionLabel = "FROM THE FOUNDER",
  message = `It gives me immense pride to introduce ColabQtrix Technologies LLP, a vision born out of the passion for solving real-world problems through intelligent technology.

With a deep belief in innovation, collaboration, and purposeful execution, ColabQtrix was founded to bridge the gap between business needs and scalable digital solutions.

Our mission is to empower startups, SMEs, and enterprises with software that’s not just functional — but transformative. From application development and user-centric design to post-deployment support and research-driven consultancy, we strive to deliver excellence at every touchpoint. We are not just a service provider — we’re your technology partner.

As we grow, our core values remain unchanged: innovation with intent, service with integrity, and growth through collaboration. I thank everyone who has supported this journey, and I look forward to building a future where ideas are engineered into impact.`,
  founderName = "Founder & CEO",
  founderTitle = "ColabQtrix Technologies LLP",
  founderImageSrc = "/images/founder.jpg",
}) => {
  return (
    <section id="founder" className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Section Badge */}
        <div className="flex justify-center mb-14">
          <span className="px-6 py-2 text-sm font-semibold border border-teal-700 text-teal-700 rounded-full tracking-wide">
            {sectionLabel}
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT IMAGE */}
          <div className="flex justify-center">

            <div className="relative w-full max-w-md h-[520px] rounded-2xl overflow-hidden shadow-lg bg-[#eef1f3] border border-gray-200 flex items-center justify-center">

              {/* If image exists */}
              {founderImageSrc ? (
                <Image
                  src={founderImageSrc}
                  alt="Founder"
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex flex-col items-center text-gray-400">
                  <svg viewBox="0 0 100 100" width="90" height="90" fill="none">
                    <circle cx="50" cy="35" r="22" stroke="#cbd5e1" strokeWidth="3"/>
                    <path d="M10 90 Q10 65 50 65 Q90 65 90 90" stroke="#cbd5e1" strokeWidth="3"/>
                  </svg>
                  <p className="mt-4 text-sm font-medium">Founder Photo</p>
                  <p className="text-xs text-gray-400">
                    Add to /public/images/founder.jpg
                  </p>
                </div>
              )}

            </div>

          </div>

          {/* RIGHT MESSAGE CARD */}
          <div className="bg-[#1f5d59] text-white rounded-2xl p-10 md:p-12 shadow-xl">

            <h2 className="text-3xl font-semibold mb-6">Message</h2>

            <div className="space-y-6 text-white/90 leading-relaxed text-[15px]">
              {message.split("\n\n").map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Founder
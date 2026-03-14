import Image from "next/image"
import Link from "next/link"

interface HeroProps {
  title?: string
  subtitle?: string
}

const Hero: React.FC<HeroProps> = ({
  title = "Data, Design, Disruption, Delivered",
  subtitle = "Collaborating towards tomorrow's tech breakthroughs.",
}) => {
  return (
    <section className="relative min-h-screen flex items-center bg-gray-50 pt-24">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>

          {/* Tag */}
          <div className="inline-flex items-center bg-green-100 text-green-800 text-[12px] font-semibold px-4 py-2 rounded-lg mb-6 tracking-wide">
            COLABQTRIX TECHNOLOGIES
          </div>

          {/* Heading */}
          <h1 className="text-[42px] md:text-[56px] lg:text-[64px] font-semibold text-gray-900 leading-[1.15] tracking-[-0.01em] mb-6">
            Data<span className="text-gray-300">,</span> Design<span className="text-gray-300">,</span>
            <br />
            Disruption<span className="text-gray-300">,</span> Delivered
          </h1>

          {/* Subtitle */}
          <p className="text-[18px] text-gray-500 mb-10 max-w-xl">
            {subtitle}
          </p>

          {/* Buttons */}
          <div className="flex gap-4">

            <Link
              href="/careers"
              className="bg-[#2f5f5b] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#244b47] transition"
            >
              Join Us
            </Link>

            <Link
              href="#contact"
              className="border border-gray-300 px-6 py-3 rounded-lg font-semibold text-gray-700 hover:bg-gray-100 transition flex items-center gap-2"
            >
              Contact Us ↗
            </Link>

          </div>

        </div>

        {/* RIGHT SIDE IMAGES */}
        <div className="relative flex justify-center">

          {/* Background Image */}
          <Image
            src="/images/hero-img-1-min.png"
            alt="Technology"
            width={520}
            height={380}
            className="rounded-2xl"
          />

          {/* Floating Logo Card */}
          <div className="absolute -left-20 top-20 bg-white p-8 rounded-2xl shadow-xl">

            <Image
              src="/images/logo.png"
              alt="ColabQtrix Logo"
              width={180}
              height={180}
            />

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero
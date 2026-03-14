import Navbar from "@/components/Navbar/Navbar"
import Footer from "@/components/Footer/Footer"
import Contact from "@/components/Contact/Contact"
import Image from "next/image"
import EndHowItWorks from "@/public/images/End_howitworks.png"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Careers – ColabQtrix Technologies",
  description: "Join our team! Explore internship opportunities at ColabQtrix.",
}

export default function CareersPage() {
  return (
    <>
      <Navbar />

      <main className="pt-32 pb-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          {/* GRID */}
          <div className="grid lg:grid-cols-2 gap-12">

            {/* LEFT JOB */}
            <div>

              <h2 className="text-3xl font-semibold text-gray-900 mb-6">
                Vacancies for Innovation & Research Intern
              </h2>

              <div className="bg-[#2b6361] text-white rounded-2xl p-8 leading-relaxed">

                <b>
                <p className="font-semibold mb-3">
                  Innovation & Research Intern
                </p>

                <p>Position: Internship (Full-Time/Part-Time)</p>
                <p>Location: Remote / Pune (Hybrid Option Available)</p>
                <p>Duration: 3 to 6 months</p>
                <p>Stipend: Performance-Based / Certificate + LOR</p>
                <p className="mb-6">Openings: 02</p>
                </b>

                <p className="text-xs font-semibold tracking-wider text-white/70 mb-2">
                  JOB DESCRIPTION
                </p>

                <p className="font-semibold underline mb-3">About the Role:</p>

                <p className="mb-4">
                  As an Innovation & Research Intern at ColabQtrix, you
                   will support new product ideas, research technical trends, and 
                   contribute to consultancy projects. You’ll help bridge business 
                   needs with technical strategy using creative thinking and analytical skills.
                </p>

                <p className="font-semibold underline mb-2">Key Responsibilities:</p>

                <p className="mb-4">
                  Conduct technical research on trends like AI, cloud, APIs, and digital transformation Assist in preparing reports, R&D documentation, and solution blueprints Support UI/UX design mockups using tools like Figma or Canva Participate in consultancy and client workshops Analyze business requirements and assist in prototype planning.
                </p>

                <p className="font-semibold underline mb-2">Requirements:</p>

                <p>
                  Students or graduates in IT, Computer Science, or Business Technology domains
                </p>

                <p>
                  Exposure to any design or research tools (Figma, Miro, Notion, Excel, etc.)
                </p>

                <p>
                  Strong analytical, documentation, and presentation skills
                </p>

                <p>
                  Curious mindset with a passion for technology innovation
                </p>

                <p>
                  Excellent verbal and written communication
                </p>

              </div>

            </div>

            {/* RIGHT JOB */}
            <div>

              <h2 className="text-3xl font-semibold text-gray-900 mb-6">
                Vacancies for Web Developer
              </h2>

              <div className="bg-[#2b6361] text-white rounded-2xl p-8 leading-relaxed">

                <b>
                  <p className="font-semibold mb-3">
                  Vacancies for Web Developer
                </p>

                <p>Position: Internship (Full-Time/Part-Time)</p>
                <p>Location: Remote / Pune (Hybrid Option Available)</p>
                <p>Duration: 3 to 6 months</p>
                <p>Stipend: Performance-Based / Certificate + LOR</p>
                <p className="mb-6">Openings: 01</p>
                </b>

                <p className="text-xs font-semibold tracking-wider text-white/70 mb-2">
                  JOB DESCRIPTION
                </p>

                <p className="font-semibold underline mb-3">About the Role:</p>

                <p className="mb-4">
                  Develop responsive websites and web applications using HTML5, CSS3, JavaScript, and modern frameworks (e.g., React, Vue, Angular). Integrate RESTful APIs and third-party libraries. Optimize website performance, speed, and scalability. Collaborate with design and development teams to implement UI/UX mockups. Conduct website testing, debugging, and cross-browser compatibility checks. Maintain and update existing websites as needed. Ensure adherence to coding standards and industry best practices.
                </p>

                <p className="font-semibold underline mb-2">Key Responsibilities:</p>

                <p className="mb-4">
                  Assist in building front-end and back-end components using HTML, CSS, JavaScript, and frameworks (React, Angular, Node.js, etc.) Write clean, testable code and collaborate via Git Integrate APIs and cloud services (Firebase, AWS, GCP) Debug, test, and document software components Contribute to code reviews, sprint planning, and agile development tasks.
                </p>

                <p className="font-semibold underline mb-2">Requirements:</p>

                <p>
                  Proficiency in HTML5, CSS3, JavaScript (ES6+)
                </p>

                <p>
                 Experience with at least one front-end framework (React.js, Angular, or Vue.js) Understanding of responsive and mobile-first design principles, Knowledge of basic SEO, web accessibility, and performance best practices Good communication skills and problem-solving mindset
                </p>

                

                <p className="font-semibold underline mt-4 mb-2">
                  Preferred (Nice-to-Have):
                </p>

                <p>
                Knowledge of back-end technologies (Node.js, PHP, or Python) Experience with CMS (WordPress, Webflow) Experience with cloud deployment (Firebase, Vercel, Netlify)                
                </p>

              </div>

            </div>

          </div>

        </div>
        {/* Bottom Decorative Image */}
        <div className="max-w-6xl mx-auto mt-24 px-6">
  <div className="relative w-full max-w-5xl mx-auto">

    {/* Background Image */}
    <Image
      src="/images/End_howitworks.png"
      alt="End How It Works"
      width={1200}
      height={260}
      className="w-full rounded-2xl"
    />

    {/* Text Overlay */}
    <div className="absolute inset-0 flex items-center justify-between px-12 text-white text-sm md:text-base font-medium">

      <p className="text-center flex-1">
        Send your resume with subject line
      </p>

      <p className="text-center flex-1">
        Send Mail to "contact@colabqtrix.com"
      </p>

      <p className="text-center flex-1">
        Mark CC to "colabqtrix@gmail.com"
      </p>

    </div>

  </div>
</div>

      </main>
      <Contact />
      <Footer />
    </>
  )
}
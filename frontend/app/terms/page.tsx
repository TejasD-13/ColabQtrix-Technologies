import Navbar from "@/components/Navbar/Navbar"
import Footer from "@/components/Footer/Footer"
import Contact from "@/components/Contact/Contact"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms & Conditions – ColabQtrix Technologies",
  description:
    "Read the Terms and Conditions for using ColabQtrix Technologies website and services.",
}

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <main className="pt-32 pb-24 bg-white">

        <div className="max-w-6xl mx-auto px-6">

          {/* Header */}
          <div className="text-center mb-14">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
              Terms &amp; Conditions
            </h1>
          </div>

          {/* Content Card */}
          <div className="bg-[#2b6361] text-white rounded-2xl p-10 leading-relaxed space-y-6">

            <p>
              The information, content, materials, graphics, and services
              provided on this website (&quot;www.colabqtrix.com&quot;) are for general
              informational purposes only and are the intellectual property of
              ColabQtrix Technologies. While we strive to keep the content
              accurate and up to date, ColabQtrix makes no representations or
              warranties of any kind, express or implied, about the completeness,
              accuracy, reliability, suitability, or availability of the Site or
              the information, products, services, or related graphics contained
              on the Site for any purpose.
            </p>

            <p>
              Any reliance you place on such information is therefore strictly at
              your own risk. Under no circumstances shall ColabQtrix Technologies
              or its representatives be liable for any direct, indirect,
              incidental, consequential, or punitive damages arising out of
              access to or use of this Site, including but not limited to loss of
              data, revenue, or profits.
            </p>

            <p>
              This website may contain links to external third-party websites.
              These links are provided solely for your convenience and do not
              constitute endorsement or control over the content or availability
              of those sites. We are not responsible for the protection and
              privacy of any information you provide while visiting such websites.
            </p>

            <p>
              All trademarks, logos, and brand names displayed on this website
              are the property of their respective owners. Unauthorized use,
              copying, or distribution of any material from this Site is
              prohibited without prior written consent from ColabQtrix Technologies.
            </p>

            <p>
              We reserve the right to modify, update, or remove any part of this
              disclaimer at any time without prior notice. Your continued use of
              the Site constitutes acceptance of these terms.
            </p>

            <h3 className="text-lg font-semibold mt-8">1. Use of Website &amp; Services</h3>
            <p>
              All content, tools, and features provided on our site are intended
              for lawful, informational, and commercial purposes only. You agree
              not to misuse, replicate, or redistribute any material, code, or
              design from this website without written permission.
            </p>

            <h3 className="text-lg font-semibold">2. Intellectual Property</h3>
            <p>
              All content, logos, trademarks, software, and designs are the
              exclusive property of ColabQtrix Technologies or its licensors.
              Unauthorized use or reproduction is strictly prohibited.
            </p>

            <h3 className="text-lg font-semibold">3. Privacy &amp; Data Handling</h3>
            <p>
              We are committed to protecting your privacy. Any data collected
              through forms, cookies, or analytics is handled in accordance with
              our Privacy Policy.
            </p>

            <h3 className="text-lg font-semibold">4. Service Availability &amp; Modifications</h3>
            <p>
              We reserve the right to modify, suspend, or discontinue any part of
              our website or services at any time, without prior notice. We are
              not liable for any temporary unavailability due to technical issues
              or maintenance.
            </p>

            <h3 className="text-lg font-semibold">5. Limitation of Liability</h3>
            <p>
              ColabQtrix Technologies shall not be held responsible for any loss,
              damage, or interruption of business arising from the use or
              inability to use our site, software, or services.
            </p>

            <h3 className="text-lg font-semibold">6. Third-Party Links</h3>
            <p>
              Our website may contain links to third-party websites or tools. We
              do not endorse or control these external sites and are not
              responsible for their content or policies.
            </p>

            <h3 className="text-lg font-semibold">7. Changes to Terms</h3>
            <p>
              We may revise these terms at any time. Continued use of the website
              or services after such changes constitutes acceptance of the
              updated terms.
            </p>

            <h3 className="text-lg font-semibold">8. Governing Law</h3>
            <p>
              These Terms &amp; Conditions are governed by and construed in
              accordance with the laws of India, and any disputes shall be
              subject to the jurisdiction of courts located in Pune, Maharashtra.
            </p>

            <p>
              By using this website or engaging with any of our services, you
              acknowledge that you have read, understood, and agreed to these terms.
            </p>

          </div>

        </div>

      </main>

      <Contact />
      <Footer />
    </>
  )
}

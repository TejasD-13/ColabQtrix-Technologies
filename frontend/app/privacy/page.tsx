import Navbar from "@/components/Navbar/Navbar"
import Footer from "@/components/Footer/Footer"
import Contact from "@/components/Contact/Contact"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy – ColabQtrix Technologies",
  description:
    "Read the Privacy Policy for ColabQtrix Technologies LLP. Learn how we collect, use, and protect your personal data.",
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />

      <main className="pt-32 pb-24 bg-white">

        <div className="max-w-6xl mx-auto px-6">

          {/* Header */}
          <div className="text-center mb-14">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
              Privacy Policy
            </h1>
          </div>

          {/* Content Card */}
          <div className="bg-[#2b6361] text-white rounded-2xl p-10 leading-relaxed space-y-6">

            {/* Disclaimer */}
            <p>
              The information and explanations provided on this page are intended
              solely as general and high-level guidance on how to draft a Privacy
              Policy or related legal documentation. This content is not, and
              should not be considered, legal advice or a substitute for
              professional legal counsel. Every business has unique legal
              obligations and privacy practices based on its services, geographic
              location, and user interactions.
            </p>

            <p>
              Therefore, ColabQtrix Technologies LLP makes no warranties or
              guarantees regarding the completeness, accuracy, or legal
              enforceability of any example language or interpretations shared on
              this page. You should not rely solely on this information when
              preparing your own Privacy Policy or Terms &amp; Conditions.
            </p>

            <p>
              We strongly recommend that you consult a qualified legal
              professional to help you fully understand the legal implications of
              your privacy obligations and to assist in creating policies tailored
              specifically to your business needs and compliance requirements.
            </p>

            
            {/* Main Policy */}
            <p className="font-semibold">Effective from: 25.07.2025</p>

            <p>
              At ColabQtrix Technologies, we value your trust and are committed
              to safeguarding your privacy.
            </p>

            <p> This Privacy Policy outlines how we
              collect, use, disclose, and manage the data of our website visitors
              and customers.
              </p>

            <p>
              We may collect personal information such as your name, email
              address, contact details, company information, and other data
              voluntarily provided by you through forms, emails, or inquiries.
            </p>

            <p>Additionally, we may collect non-personal data, including IP
              addresses, browser details, and usage patterns, through cookies and
              analytics tools to enhance user experience and improve our services.
        </p>

            <p>
              We use the information collected to communicate with you, provide
              services, respond to inquiries, customize user experiences, and
              ensure the security and performance of our website.
            </p>

            <p>
              We do not sell or rent your personal data. However, we may share
              information with trusted third-party partners for operational
              purposes, ensuring they adhere to strict confidentiality and
              security standards. Your data is protected using encryption, secure
              servers, and other industry-standard practices to prevent
              unauthorized access or misuse.
            </p>

            <p>
              Our website uses cookies and similar tracking technologies to
              analyze traffic and improve site functionality. You can adjust your
              browser settings to manage or disable cookies as per your
              preference.
            </p>

            <p>
              Depending on your jurisdiction, you may have rights to access,
              correct, or delete your personal information, withdraw consent, or
              request data portability. To exercise these rights, please contact
              us at{" "}
              <a
                href="mailto:contact@colabqtrix.com"
                className="underline hover:text-white/80 transition-colors"
              >
                contact@colabqtrix.com
              </a>
              .
            </p>

          </div>

        </div>

      </main>

      <Contact />
      <Footer />
    </>
  )
}

import { MapPin, Mail, Phone } from "lucide-react"

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-20">

          <span className="px-4 py-1.5 bg-green-100 text-green-800 text-xs font-semibold rounded-lg">
            CONTACT
          </span>

          <h2 className="text-4xl font-semibold text-gray-900 mt-4">
            Contact Us
          </h2>

          <p className="text-gray-500 mt-4 max-w-xl mx-auto leading-relaxed">
            Utilize our tools to develop your concepts and bring your vision to life.
            Once complete, effortlessly share your creations.
          </p>

        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT CONTACT INFO */}
          <div className="space-y-10">

            {/* Phone */}
            <div className="flex items-start gap-6">

              <div className="w-14 h-14 rounded-full border border-gray-300 flex items-center justify-center">
                <Phone size={20} className="text-gray-500" />
              </div>

              <div>
                <p className="text-gray-500 mb-1">Phone</p>
                <p className="font-semibold text-gray-800">
                  (+91) - 87998 73735 | (+91) - 7588 495977
                </p>
              </div>

            </div>

            {/* Email */}
            <div className="flex items-start gap-6">

              <div className="w-14 h-14 rounded-full border border-gray-300 flex items-center justify-center">
                <Mail size={20} className="text-gray-500" />
              </div>

              <div>
                <p className="text-gray-500 mb-1">Email</p>
                <p className="font-semibold text-gray-800">
                  contact@colabqtrix.com | colabqtrix@gmail.com
                </p>
              </div>

            </div>

            {/* Address */}
            <div className="flex items-start gap-6">

              <div className="w-14 h-14 rounded-full border border-gray-300 flex items-center justify-center">
                <MapPin size={20} className="text-gray-500" />
              </div>

              <div>
                <p className="text-gray-500 mb-1">Address</p>
                <p className="font-semibold text-gray-800 leading-relaxed">
                  A-705 Ganga Fernhill Society, Punekar Nagar, Undri,
                  Pune, (M.H.), India- 411060
                </p>
              </div>

            </div>

          </div>

          {/* MAP */}
          <div className="rounded-xl overflow-hidden border border-gray-200">

            <iframe
              src="https://maps.google.com/maps?q=Ganga%20Fernhill%20Society%20Undri%20Pune&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="360"
              style={{ border: 0 }}
              loading="lazy"
            />

          </div>

        </div>

      </div>

    </section>
  )
}

export default Contact
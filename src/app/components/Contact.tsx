import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Office Location",
    value:
      "Metropolitan Medical Center\n123 Medical Plaza, Suite 400\nNew York, NY 10001",
  },
  {
    icon: Phone,
    label: "Office Phone",
    value: "(212) 555-0192",
  },
  {
    icon: Mail,
    label: "Email",
    value: "dr.mitchell@metromed-path.com",
  },
  {
    icon: Clock,
    label: "Office Hours",
    value:
      "Monday - Friday: 8:00 AM - 5:00 PM\nEmergency consultations available",
  },
];

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#f4f8fd]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#2d9cdb] text-sm font-semibold uppercase tracking-widest mb-3">
            Contact & Consultation
          </p>
          <h2
            className="text-[#1a4f7a] mb-4"
            style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1.2 }}
          >
            Get in Touch
          </h2>
          <div className="w-12 h-1 bg-[#2d9cdb] rounded-full mx-auto mb-5" />
          <p className="text-gray-600 max-w-xl mx-auto leading-relaxed">
            Whether you need a second opinion, expert witness services, or an
            intraoperative consultation, we're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-5">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <div
                  key={info.label}
                  className="flex items-start gap-4 bg-white rounded-xl p-5 border border-[#dde8f4] shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#1a4f7a] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-[#1a4f7a] text-xs font-semibold mb-1">
                      {info.label}
                    </p>
                    <p className="text-gray-600 text-sm whitespace-pre-line leading-snug">
                      {info.value}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Affiliation Banner */}
            <div className="bg-[#1a4f7a] rounded-xl p-6 text-white">
              <p className="text-blue-200 text-xs font-semibold uppercase tracking-wider mb-2">
                Hospital Affiliation
              </p>
              <p className="font-semibold mb-1">Metropolitan Medical Center</p>
              <p className="text-blue-200 text-sm leading-relaxed">
                Department of Pathology & Laboratory Medicine
              </p>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-blue-100 text-xs">
                  For urgent intraoperative consultations, please contact the
                  department directly at the OR liaison number.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl p-8 border border-[#dde8f4] shadow-sm">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h3
                    className="text-[#1a4f7a] mb-2"
                    style={{ fontSize: "1.3rem", fontWeight: 700 }}
                  >
                    Message Sent!
                  </h3>
                  <p className="text-gray-600 text-sm max-w-sm leading-relaxed">
                    Thank you for reaching out. Dr. Mitchell's office will
                    respond to your inquiry within 1–2 business days.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: "",
                        email: "",
                        phone: "",
                        organization: "",
                        subject: "",
                        message: "",
                      });
                    }}
                    className="mt-6 px-5 py-2 rounded-full border border-[#2d9cdb] text-[#2d9cdb] text-sm hover:bg-[#2d9cdb] hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h3
                    className="text-[#1a4f7a] mb-6"
                    style={{ fontSize: "1.2rem", fontWeight: 700 }}
                  >
                    Consultation Request Form
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#1a4f7a] mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="Dr. John Smith"
                          className="w-full px-4 py-2.5 rounded-lg border border-[#dde8f4] bg-[#f4f8fd] text-gray-800 text-sm outline-none focus:border-[#2d9cdb] focus:ring-2 focus:ring-[#2d9cdb]/20 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#1a4f7a] mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          placeholder="john@hospital.com"
                          className="w-full px-4 py-2.5 rounded-lg border border-[#dde8f4] bg-[#f4f8fd] text-gray-800 text-sm outline-none focus:border-[#2d9cdb] focus:ring-2 focus:ring-[#2d9cdb]/20 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#1a4f7a] mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="(212) 555-0000"
                          className="w-full px-4 py-2.5 rounded-lg border border-[#dde8f4] bg-[#f4f8fd] text-gray-800 text-sm outline-none focus:border-[#2d9cdb] focus:ring-2 focus:ring-[#2d9cdb]/20 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#1a4f7a] mb-1.5">
                          Organization / Hospital
                        </label>
                        <input
                          type="text"
                          name="organization"
                          value={form.organization}
                          onChange={handleChange}
                          placeholder="Memorial Hospital"
                          className="w-full px-4 py-2.5 rounded-lg border border-[#dde8f4] bg-[#f4f8fd] text-gray-800 text-sm outline-none focus:border-[#2d9cdb] focus:ring-2 focus:ring-[#2d9cdb]/20 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1a4f7a] mb-1.5">
                        Service Required *
                      </label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-[#dde8f4] bg-[#f4f8fd] text-gray-800 text-sm outline-none focus:border-[#2d9cdb] focus:ring-2 focus:ring-[#2d9cdb]/20 transition-all"
                      >
                        <option value="">Select a service...</option>
                        <option value="diagnostic">
                          Diagnostic Consultation / Second Opinion
                        </option>
                        <option value="expert">Expert Witness Services</option>
                        <option value="intraop">
                          Intraoperative Consultation
                        </option>
                        <option value="other">Other Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1a4f7a] mb-1.5">
                        Message / Case Details *
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Please briefly describe your case or consultation need..."
                        className="w-full px-4 py-2.5 rounded-lg border border-[#dde8f4] bg-[#f4f8fd] text-gray-800 text-sm outline-none focus:border-[#2d9cdb] focus:ring-2 focus:ring-[#2d9cdb]/20 transition-all resize-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1a4f7a] text-white hover:bg-[#2d9cdb] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Send Consultation Request
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-gray-400 text-xs text-center">
                      * Required fields. All communications are strictly
                      confidential.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { CheckCircle, Clock, FileText, Users } from "lucide-react";

const services = [
  {
    title: "Diagnostic Consultation",
    description:
      "Second-opinion consultations for complex or ambiguous pathology cases. Dr. Mitchell provides comprehensive written reports with diagnostic conclusions and clinical recommendations.",
    features: [
      "Slide review & re-evaluation",
      "Additional staining if required",
      "Written diagnostic summary",
      "Direct clinician communication",
    ],
    icon: FileText,
    turnaround: "3–5 business days",
  },
  {
    title: "Expert Witness Services",
    description:
      "Qualified expert witness testimony and case review for medical malpractice, personal injury, and other litigation involving pathology diagnosis.",
    features: [
      "Case file & records review",
      "Standard-of-care analysis",
      "Deposition & trial testimony",
      "Detailed expert reports",
    ],
    icon: Users,
    turnaround: "By arrangement",
  },
  {
    title: "Rapid Intraoperative Consultation",
    description:
      "Real-time frozen section analysis and intraoperative pathology consultation services, enabling surgical teams to make informed decisions during procedures.",
    features: [
      "Frozen section diagnosis",
      "Tumor margin assessment",
      "Sentinel lymph node evaluation",
      "Direct OR communication",
    ],
    icon: Clock,
    turnaround: "< 20 minutes intraoperatively",
  },
];

const processSteps = [
  { step: "01", title: "Submit Inquiry", desc: "Contact our office with your case details or referral." },
  { step: "02", title: "Case Review", desc: "Dr. Mitchell reviews the clinical information and specimens." },
  { step: "03", title: "Diagnostic Analysis", desc: "Comprehensive analysis using advanced laboratory techniques." },
  { step: "04", title: "Report Delivery", desc: "Detailed written report delivered within the agreed timeframe." },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#2d9cdb] text-sm font-semibold uppercase tracking-widest mb-3">
            Professional Services
          </p>
          <h2 className="text-[#1a4f7a] mb-4" style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1.2 }}>
            Pathology Services Offered
          </h2>
          <div className="w-12 h-1 bg-[#2d9cdb] rounded-full mx-auto mb-5" />
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Tailored services for clinicians, hospitals, and legal professionals
            requiring expert pathology consultation and diagnostic precision.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="rounded-2xl border border-[#dde8f4] overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                {/* Card Header */}
                <div className="bg-[#1a4f7a] p-7">
                  <div className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-white mb-2" style={{ fontSize: "1.1rem", fontWeight: 600 }}>
                    {service.title}
                  </h3>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20">
                    <Clock className="w-3 h-3 text-blue-200" />
                    <span className="text-blue-100 text-xs">{service.turnaround}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-7 bg-white">
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-2.5">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-[#2d9cdb] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Process */}
        <div className="bg-[#f4f8fd] rounded-3xl p-10 border border-[#dde8f4]">
          <h3 className="text-center text-[#1a4f7a] mb-10" style={{ fontSize: "1.4rem", fontWeight: 700 }}>
            How the Consultation Process Works
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, idx) => (
              <div key={step.step} className="flex flex-col items-center text-center">
                <div className="relative">
                  <div className="w-14 h-14 rounded-full bg-[#1a4f7a] flex items-center justify-center mb-4">
                    <span className="text-white font-bold text-sm">{step.step}</span>
                  </div>
                  {idx < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-7 left-14 w-full h-0.5 bg-[#2d9cdb]/30" />
                  )}
                </div>
                <h4 className="text-[#1a4f7a] mb-1" style={{ fontSize: "0.95rem", fontWeight: 600 }}>
                  {step.title}
                </h4>
                <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

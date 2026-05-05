import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Dr. James Okafor",
    role: "Oncologist, Memorial Cancer Institute",
    quote:
      "Dr. Mitchell's second-opinion diagnoses have been invaluable in our oncology practice. Her reports are thorough, clinically actionable, and she is always available to discuss complex cases personally.",
    initials: "JO",
    color: "bg-[#1a4f7a]",
  },
  {
    name: "Dr. Sarah Nakamura",
    role: "Hematologist, University Medical Center",
    quote:
      "I have referred numerous difficult hematopathology cases to Dr. Mitchell over the years. Her expertise in bone marrow pathology is exceptional, and her turnaround time is consistently impressive.",
    initials: "SN",
    color: "bg-[#2d9cdb]",
  },
  {
    name: "Dr. Robert Vasquez",
    role: "General Surgeon, St. Luke's Hospital",
    quote:
      "During intraoperative consultations, Dr. Mitchell's frozen section reads are precise and delivered promptly. Her clear communication with the surgical team is exactly what we need in high-pressure situations.",
    initials: "RV",
    color: "bg-[#1a7a5a]",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#2d9cdb] text-sm font-semibold uppercase tracking-widest mb-3">
            Testimonials
          </p>
          <h2 className="text-[#1a4f7a] mb-4" style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1.2 }}>
            What Colleagues Say
          </h2>
          <div className="w-12 h-1 bg-[#2d9cdb] rounded-full mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative bg-[#f4f8fd] rounded-2xl p-7 border border-[#dde8f4] hover:shadow-md transition-shadow"
            >
              <Quote className="w-8 h-8 text-[#2d9cdb]/20 mb-4" />
              <p className="text-gray-600 text-sm leading-relaxed mb-7 italic">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white text-xs font-bold">{t.initials}</span>
                </div>
                <div>
                  <p className="text-[#1a4f7a] text-sm font-semibold">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

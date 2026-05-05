import { Award, BookOpen, GraduationCap, Star } from "lucide-react";

interface AboutProps {
  doctorImage: string;
}

const credentials = [
  {
    icon: GraduationCap,
    title: "Education",
    items: [
      "MD — Johns Hopkins University School of Medicine",
      "PhD in Molecular Pathology — Harvard University",
      "Residency in Anatomic & Clinical Pathology — Mayo Clinic",
    ],
  },
  {
    icon: Award,
    title: "Board Certifications",
    items: [
      "American Board of Pathology — Anatomic & Clinical Pathology",
      "Fellow, College of American Pathologists (FCAP)",
      "Subspecialty: Hematopathology & Cytopathology",
    ],
  },
  {
    icon: Star,
    title: "Affiliations",
    items: [
      "Chief of Pathology, Metropolitan Medical Center",
      "Adjunct Professor, State University Medical School",
      "Member, United States & Canadian Academy of Pathology",
    ],
  },
  {
    icon: BookOpen,
    title: "Awards & Recognition",
    items: [
      "Excellence in Diagnostic Medicine Award (2022)",
      "Top Doctor — U.S. News & World Report (2019–2024)",
      "National Institutes of Health Research Grant Recipient",
    ],
  },
];

export function About({ doctorImage }: AboutProps) {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Image */}
          <div className="w-full lg:w-5/12 flex-shrink-0">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl bg-[#2d9cdb]/10 border border-[#2d9cdb]/20" />
              <img
                src={doctorImage}
                alt="Dr. Eleanor Mitchell"
                className="relative rounded-2xl w-full object-cover shadow-xl"
                style={{ maxHeight: "560px" }}
              />
              {/* Badge */}
              <div className="absolute bottom-6 -right-6 bg-white rounded-xl shadow-lg px-5 py-4 flex flex-col items-center border border-gray-100">
                <span className="text-3xl font-bold text-[#1a4f7a]">20+</span>
                <span className="text-xs text-gray-500 text-center mt-1">Years of<br/>Excellence</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <p className="text-[#2d9cdb] text-sm font-semibold uppercase tracking-widest mb-3">
              About Dr. Mitchell
            </p>
            <h2 className="text-[#1a4f7a] mb-6" style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1.2 }}>
              A Dedication to Precision Diagnostics & Patient Outcomes
            </h2>
            <div className="w-12 h-1 bg-[#2d9cdb] rounded-full mb-6" />
            <p className="text-gray-600 leading-relaxed mb-5">
              Dr. Eleanor Mitchell is a board-certified clinical pathologist with over two
              decades of experience in anatomic pathology, hematopathology, and molecular
              diagnostics. She has dedicated her career to bridging the gap between
              laboratory science and clinical care, providing the accurate diagnoses that
              guide life-changing treatment decisions.
            </p>
            <p className="text-gray-600 leading-relaxed mb-10">
              As Chief of Pathology at Metropolitan Medical Center, Dr. Mitchell oversees
              a department that processes more than 50,000 specimens annually. Her research
              has been published in leading peer-reviewed journals, and she regularly
              lectures at national and international medical conferences.
            </p>

            {/* Credentials Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {credentials.map((cred) => {
                const Icon = cred.icon;
                return (
                  <div
                    key={cred.title}
                    className="bg-[#f4f8fd] rounded-xl p-5 border border-[#dde8f4]"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-[#2d9cdb]/15 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#2d9cdb]" />
                      </div>
                      <h3 className="text-[#1a4f7a] text-sm" style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                        {cred.title}
                      </h3>
                    </div>
                    <ul className="space-y-1.5">
                      {cred.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-gray-600 text-xs leading-snug">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2d9cdb] flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

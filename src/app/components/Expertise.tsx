import { FlaskConical, Dna, Microscope, HeartPulse, Brain, Droplets } from "lucide-react";

const areas = [
  {
    icon: Microscope,
    title: "Anatomic Pathology",
    description:
      "Expert evaluation of surgical specimens, biopsies, and cytology samples to provide accurate diagnoses for a wide range of conditions including cancer, inflammatory disorders, and infectious diseases.",
    tags: ["Surgical Pathology", "Cytopathology", "Frozen Sections"],
  },
  {
    icon: Droplets,
    title: "Hematopathology",
    description:
      "Specialized diagnosis of disorders affecting blood, bone marrow, and lymphoid tissues — including leukemias, lymphomas, and myeloproliferative conditions.",
    tags: ["Blood Disorders", "Lymphoma", "Bone Marrow Biopsy"],
  },
  {
    icon: Dna,
    title: "Molecular Pathology",
    description:
      "Advanced genetic and molecular testing to identify mutations, chromosomal abnormalities, and biomarkers that guide targeted therapies and personalized medicine.",
    tags: ["NGS Panel Testing", "FISH", "PCR Diagnostics"],
  },
  {
    icon: FlaskConical,
    title: "Clinical Chemistry",
    description:
      "Interpretation of complex laboratory panels encompassing metabolic, endocrine, cardiac, and toxicology testing to assist clinicians in managing patient health.",
    tags: ["Metabolic Panels", "Endocrinology", "Toxicology"],
  },
  {
    icon: HeartPulse,
    title: "Cardiovascular Pathology",
    description:
      "Evaluation of cardiac biopsies and vascular specimens for cardiomyopathies, vasculitis, and ischemic heart disease with subspecialty expertise.",
    tags: ["Cardiac Biopsy", "Vascular Pathology", "Ischemic Disease"],
  },
  {
    icon: Brain,
    title: "Neuropathology Consultation",
    description:
      "Consultation services for CNS tumors, neurodegenerative diseases, and demyelinating disorders, collaborating with neurology and neurosurgery teams.",
    tags: ["CNS Tumors", "Neurodegeneration", "Demyelination"],
  },
];

export function Expertise() {
  return (
    <section id="expertise" className="py-24 bg-[#f4f8fd]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#2d9cdb] text-sm font-semibold uppercase tracking-widest mb-3">
            Areas of Expertise
          </p>
          <h2 className="text-[#1a4f7a] mb-4" style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1.2 }}>
            Comprehensive Pathology Subspecialties
          </h2>
          <div className="w-12 h-1 bg-[#2d9cdb] rounded-full mx-auto mb-5" />
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            With subspecialty training across multiple pathology disciplines, Dr. Mitchell
            delivers unparalleled diagnostic precision from specimen to report.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {areas.map((area) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                className="group bg-white rounded-2xl p-7 shadow-sm border border-[#dde8f4] hover:shadow-md hover:border-[#2d9cdb]/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1a4f7a] flex items-center justify-center mb-5 group-hover:bg-[#2d9cdb] transition-colors">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-[#1a4f7a] mb-3" style={{ fontSize: "1.05rem", fontWeight: 600 }}>
                  {area.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">
                  {area.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {area.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#f4f8fd] border border-[#dde8f4] text-[#2d9cdb] text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

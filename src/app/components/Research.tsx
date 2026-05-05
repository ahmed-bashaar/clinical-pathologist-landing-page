import { ExternalLink, BookMarked } from "lucide-react";

interface ResearchProps {
  labImage: string;
  slideImage: string;
}

const publications = [
  {
    year: "2024",
    journal: "Journal of Pathology",
    title:
      "Integrating Next-Generation Sequencing into Routine Clinical Pathology Practice: Challenges and Opportunities",
    authors: "Mitchell E, Okafor J, Yamamoto T, et al.",
  },
  {
    year: "2023",
    journal: "Modern Pathology",
    title:
      "Deep Learning-Assisted Histopathological Grading of Prostate Carcinoma: A Multi-Center Validation Study",
    authors: "Mitchell E, Chen W, Nakamura S, Petrov A.",
  },
  {
    year: "2022",
    journal: "American Journal of Clinical Pathology",
    title:
      "Predictive Biomarkers in Triple-Negative Breast Cancer: A Comparative Immunohistochemistry Analysis",
    authors: "Mitchell E, Ramirez L, Singh P, et al.",
  },
  {
    year: "2021",
    journal: "Blood",
    title:
      "Novel Morphologic Criteria for the Classification of Aggressive B-Cell Lymphomas in the WHO 2022 Update",
    authors: "Mitchell E, Vasquez C, Kim JH, et al.",
  },
  {
    year: "2020",
    journal: "Laboratory Investigation",
    title:
      "Liquid Biopsy in Clinical Oncology: Current Evidence and Future Perspectives for Pathologists",
    authors: "Mitchell E, Park S, Dubois F.",
  },
];

const researchFocus = [
  "AI-assisted digital pathology and computational image analysis",
  "Molecular biomarkers in hematologic malignancies",
  "Liquid biopsy techniques for early cancer detection",
  "Integration of genomics into routine surgical pathology workflows",
];

export function Research({ labImage, slideImage }: ResearchProps) {
  return (
    <section id="research" className="py-24 bg-[#f4f8fd]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#2d9cdb] text-sm font-semibold uppercase tracking-widest mb-3">
            Research & Publications
          </p>
          <h2
            className="text-[#1a4f7a] mb-4"
            style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1.2 }}
          >
            Advancing the Science of Pathology
          </h2>
          <div className="w-12 h-1 bg-[#2d9cdb] rounded-full mx-auto mb-5" />
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Dr. Mitchell's research portfolio spans molecular diagnostics,
            digital pathology, and clinical biomarker discovery, with over 40
            peer-reviewed publications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: Research focus + Images */}
          <div className="lg:col-span-2 space-y-6">
            {/* Research Image 1 */}
            <div className="rounded-2xl overflow-hidden h-48 shadow-md">
              <img
                src={labImage}
                alt="Research laboratory"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Focus Areas */}
            <div className="bg-white rounded-2xl p-6 border border-[#dde8f4] shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <BookMarked className="w-5 h-5 text-[#2d9cdb]" />
                <h3
                  className="text-[#1a4f7a]"
                  style={{ fontSize: "1rem", fontWeight: 600 }}
                >
                  Current Research Focus
                </h3>
              </div>
              <ul className="space-y-3">
                {researchFocus.map((focus) => (
                  <li key={focus} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#2d9cdb] flex-shrink-0" />
                    <span className="text-gray-600 text-sm leading-snug">
                      {focus}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Research Image 2 */}
            <div className="rounded-2xl overflow-hidden h-44 shadow-md">
              <img
                src={slideImage}
                alt="Pathology slide"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Publications List */}
          <div className="lg:col-span-3">
            <h3
              className="text-[#1a4f7a] mb-6"
              style={{ fontSize: "1.15rem", fontWeight: 600 }}
            >
              Selected Publications
            </h3>
            <div className="space-y-4">
              {publications.map((pub) => (
                <div
                  key={pub.doi}
                  className="bg-white rounded-xl p-6 border border-[#dde8f4] shadow-sm hover:shadow-md hover:border-[#2d9cdb]/30 transition-all group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-white bg-[#2d9cdb] px-2.5 py-0.5 rounded-full">
                          {pub.year}
                        </span>
                        <span className="text-xs text-[#2d9cdb] font-medium italic">
                          {pub.journal}
                        </span>
                      </div>
                      <h4
                        className="text-[#1a4f7a] leading-snug mb-2"
                        style={{ fontSize: "0.9rem", fontWeight: 600 }}
                      >
                        {pub.title}
                      </h4>
                      <p className="text-gray-500 text-xs">{pub.authors}</p>
                    </div>
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 p-2 rounded-lg border border-[#dde8f4] text-gray-400 hover:text-[#2d9cdb] hover:border-[#2d9cdb] transition-colors"
                      aria-label="View publication"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 text-center">
              <a
                href="#"
                className="inline-flex items-center gap-2 text-[#2d9cdb] text-sm font-medium hover:underline"
              >
                View all 40+ publications on PubMed
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

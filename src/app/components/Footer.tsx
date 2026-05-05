import { Microscope, Linkedin, Mail, Phone } from "lucide-react";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Services", href: "#services" },
  { label: "Research", href: "#research" },
];

const specialties = [
  "Anatomic Pathology",
  "Hematopathology",
  "Molecular Pathology",
  "Clinical Chemistry",
  "Cardiovascular Pathology",
  "Neuropathology",
];

export function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0d2f4a] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-[#2d9cdb] flex items-center justify-center">
                <Microscope className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-semibold text-sm">Dr. Eleanor Mitchell</p>
                <p className="text-blue-300 text-xs">MD, PhD, FCAP</p>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed mb-5">
              Board-certified clinical pathologist dedicated to precision
              diagnostics and advancing laboratory medicine.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#2d9cdb] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:dr.mitchell@metromed-path.com"
                aria-label="Email"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#2d9cdb] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="tel:+12125550192"
                aria-label="Phone"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#2d9cdb] transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-blue-300 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialties */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Specialties
            </h4>
            <ul className="space-y-2.5">
              {specialties.map((s) => (
                <li key={s} className="text-blue-300 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-3 text-blue-200 text-sm">
              <li className="leading-snug">
                Metropolitan Medical Center
                <br />
                123 Medical Plaza, Suite 400
                <br />
                New York, NY 10001
              </li>
              <li>(212) 555-0192</li>
              <li>dr.mitchell@metromed-path.com</li>
              <li className="text-xs text-blue-400 pt-1">
                Mon–Fri: 8:00 AM – 5:00 PM
              </li>
            </ul>
          </div>
        </div>

        {/* Divider + Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-400">
          <p>
            © {new Date().getFullYear()} Dr. Eleanor Mitchell, MD, PhD, FCAP.
            All rights reserved.
          </p>
          <p>
            This website is intended for healthcare professionals and referral
            purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}

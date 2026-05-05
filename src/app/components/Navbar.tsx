import { useState, useEffect } from "react";
import { Menu, X, Microscope } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Services", href: "#services" },
  { label: "Research", href: "#research" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1a4f7a] flex items-center justify-center">
              <Microscope className="w-5 h-5 text-white" />
            </div>
            <div>
              <p
                className={`font-semibold text-sm leading-tight transition-colors ${scrolled ? "text-[#1a4f7a]" : "text-white"}`}
              >
                Dr. Eleanor Mitchell
              </p>
              <p
                className={`text-xs leading-tight transition-colors ${scrolled ? "text-[#5a7fa0]" : "text-blue-200"}`}
              >
                MD, PhD — Clinical Pathologist
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`text-sm transition-colors hover:text-[#2d9cdb] ${
                  scrolled ? "text-[#2c3e50]" : "text-white"
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("#contact")}
              className="ml-2 px-5 py-2 rounded-full bg-[#2d9cdb] text-white text-sm hover:bg-[#1a84c5] transition-colors"
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className={scrolled ? "text-[#2c3e50]" : "text-white"} />
            ) : (
              <Menu className={scrolled ? "text-[#2c3e50]" : "text-white"} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left text-sm text-[#2c3e50] hover:text-[#2d9cdb] transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("#contact")}
              className="mt-2 px-5 py-2.5 rounded-full bg-[#2d9cdb] text-white text-sm hover:bg-[#1a84c5] transition-colors text-center"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

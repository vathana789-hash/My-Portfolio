
import Button from "@/components/Button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navlink = [
  { href: "#about", label: "About" },
  { href: "#project", label: "Project" },
  { href: "skills", label: "Skills"},
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Testimonials" },
];

function Navbar() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500
      ${isScrolled ? "glass-strong py-3" : "bg-transparent py-5"}`}
    >
      <nav className="container mx-auto flex items-center justify-between px-6">

        {/* Logo */}
        <a
          href="#"
          className="text-xl font-bold tracking-tight hover:text-primary"
        >
          PM<span className="text-primary">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <div className="glass rounded-full py-1 px-2 flex items-center gap-1">
            {navlink.map((link) => (
              <a
                className="py-2 px-4 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface"
                key={link.href}
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button size="sm">
            Contact Me
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground cursor-pointer"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong animate-fade-in">
          <div className="container mx-auto py-6 px-6 flex flex-col gap-3">

            {/* Navigation Links */}
            {navlink.map((link) => (
              <a
                className="text-lg text-muted-foreground hover:text-foreground py-2"
                key={link.href}
                onClick={() => setMobileMenuOpen(false)}
                href={link.href}
              >
                {link.label}
              </a>
            ))}

            {/* Centered Contact Me Button */}
            <div className="w-full">
              <Button
                className="w-full flex items-center justify-center text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Me
              </Button>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;

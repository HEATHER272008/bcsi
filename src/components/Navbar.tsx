import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, HelpCircle, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/FB_IMG_1767617453285.png";
import { Button } from "@/components/ui/button";

type NavbarProps = {
  onOpenTutorial: () => void;
};

const Navbar = ({ onOpenTutorial }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Programs", path: "/programs" },
    { name: "Scholarships", path: "/scholarships" },
    { name: "Personnel", path: "/personnel" },
    { name: "Student Life", path: "/organizations" },
    { name: "Enrollment", path: "/enrollment" },
    { name: "Announcements", path: "/announcements" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className={`sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? "shadow-xl" : "shadow-md"}`}>
      {/* TOP BAR — White with centered logo */}
      <div className="bg-background border-b border-border">
        <div className="container mx-auto px-4 flex items-center justify-center py-3">
          <Link to="/" className="flex items-center gap-4 hover:opacity-90 transition-opacity">
            <img
              src={logo}
              alt="BCSI Logo"
              className={`object-contain transition-all duration-300 ${scrolled ? "h-10 w-10" : "h-14 w-14"}`}
            />
            <div className="text-center leading-tight">
              <h1 className="font-serif font-bold text-lg md:text-xl text-primary tracking-wide">
                BCSI
              </h1>
              <p className="text-[10px] md:text-xs text-muted-foreground font-medium uppercase tracking-widest">
                Binmaley Catholic School Inc.
              </p>
              <p className="hidden md:block text-[10px] text-muted-foreground italic">
                Excellence in Catholic Education
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* NAVIGATION BAR — Blue */}
      <nav className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          {/* Desktop nav */}
          <div className="hidden lg:flex items-center justify-center h-11">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-all duration-200 hover:bg-white/15 ${
                  isActive(link.path)
                    ? "bg-accent text-accent-foreground"
                    : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={onOpenTutorial}
              className="ml-2 px-3 py-1.5 text-xs font-medium flex items-center gap-1 rounded hover:bg-white/15 transition"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              Guide
            </button>
          </div>

          {/* Mobile nav trigger */}
          <div className="flex items-center justify-between h-11 lg:hidden">
            <span className="text-sm font-medium">Menu</span>
            <Button
              variant="ghost"
              size="icon"
              className="text-primary-foreground h-8 w-8"
              onClick={() => setIsOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile slide-out */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 h-full w-72 bg-primary text-primary-foreground z-50 lg:hidden shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <img src={logo} alt="BCSI" className="h-8 w-8 object-contain" />
                  <span className="font-serif font-semibold">BCSI</span>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="p-4 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-2.5 rounded-md text-sm font-medium transition-all ${
                      isActive(link.path)
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-white/10"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenTutorial();
                  }}
                  className="w-full mt-4 flex items-center gap-2"
                >
                  <HelpCircle className="h-4 w-4" />
                  Site Guide
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

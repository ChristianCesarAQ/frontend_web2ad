import { Link, useLocation } from "react-router-dom";
import { Menu, X, Mail } from "lucide-react";
import { useState } from "react";

export default function PublicNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: "/pricing", label: "Pricing" },
    { path: "/docs", label: "Docs" },
    { path: "/about", label: "About" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(9,9,11,0.92)",
        borderBottom: "1px solid var(--border)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
            style={{ background: "var(--accent)" }}
          >
            W
          </div>
          <span
            className="font-semibold text-sm"
            style={{ color: "var(--text-primary)" }}
          >
            Web2AD
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="px-3 py-1.5 rounded-lg text-sm transition"
              style={{
                color: isActive(link.path)
                  ? "var(--text-primary)"
                  : "var(--text-muted)",
                background: isActive(link.path)
                  ? "var(--bg-elevated)"
                  : "transparent",
                fontWeight: isActive(link.path) ? 500 : 400,
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-2">
          <Link
            to="/login"
            className="px-3.5 py-1.5 rounded-lg text-sm font-medium transition"
            style={{ color: "var(--text-secondary)" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--text-primary)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--text-secondary)")
            }
          >
            Sign in
          </Link>
          <Link
            to="/register"
            className="px-3.5 py-1.5 rounded-lg text-sm font-semibold transition"
            style={{ background: "var(--accent)", color: "#fff" }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Get started free
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-lg transition"
          style={{ color: "var(--text-secondary)" }}
        >
          {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          className="md:hidden px-6 pb-4 pt-2"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="px-3 py-2 rounded-lg text-sm transition"
                style={{
                  color: isActive(link.path)
                    ? "var(--text-primary)"
                    : "var(--text-muted)",
                }}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div
              className="flex flex-col gap-2 mt-3 pt-3"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <Link
                to="/login"
                className="py-2 rounded-lg text-sm text-center font-medium transition"
                style={{
                  border: "1px solid var(--border)",
                  color: "var(--text-secondary)",
                }}
                onClick={() => setIsMenuOpen(false)}
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="py-2 rounded-lg text-sm text-center font-semibold"
                style={{ background: "var(--accent)", color: "#fff" }}
                onClick={() => setIsMenuOpen(false)}
              >
                Get started free
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Works",
    href: "/works",
    dropdown: [
      { label: "Applications", href: "/works/applications" },
      { label: "Fictions", href: "/works/fictions" },
      { label: "Learning", href: "/works/learning" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [worksOpen, setWorksOpen] = useState(false);
  const [mobileWorksOpen, setMobileWorksOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setWorksOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&display=swap');

        :root {
          --nav-bg: #0a0a0a;
          --nav-border: rgba(255,255,255,0.08);
          --text-primary: #f0ece4;
          --text-muted: rgba(240,236,228,0.5);
          --dropdown-bg: #ffffff;
          --dropdown-text: #111111;
          --dropdown-divider: rgba(0,0,0,0.1);
          --dropdown-hover-bg: #f4f4f4;
          --logo-height: 42px;
          --logo-width: calc(var(--logo-height) * 2.4);
          --nav-h: calc(var(--logo-height) + 22px);
        }

        /* ── Navbar shell ── */
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          height: var(--nav-h);
          /* FIX 3: subtle top-to-bottom gradient */
          background: linear-gradient(to bottom, #1c1c1c 0%, #0a0a0a 100%);
          font-family: 'DM Sans', sans-serif;
          transition: box-shadow 0.3s ease;
        }
        .navbar.scrolled {
          box-shadow: 0 2px 40px rgba(0,0,0,0.7);
        }

        /* ── Nav inner: logo | centered links | hire me ── */
        .nav-inner {
          height: 100%;
          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: stretch;
          padding: 0;
        }

        /* ── Logo ── */
        .nav-logo {
          display: flex;
          align-items: center;
          /* FIX 2: only horizontal padding, no vertical — image fills full nav height */
          padding: 0 32px;
          flex-shrink: 0;
        }
        .nav-logo a {
          display: block;
          /* FIX 2: full nav height so transparent image uses all available space */
          height: var(--nav-h);
          width: calc(var(--nav-h) * 2.4);
        }
        .nav-logo img {
          height: 100%;
          width: 100%;
          object-fit: contain;
          object-position: left center;
          display: block;
        }

        /* ── Desktop nav links — centered ── */
        .nav-links {
          display: flex;
          align-items: stretch;
          justify-content: center;
          gap: 0;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-links > li,
        .dropdown-wrap {
          display: flex;
          align-items: stretch;
        }

        /* ── Single nav tab ── */
        .nav-link {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 0 22px;
          height: 100%;
          color: var(--text-primary);
          text-decoration: none;
          font-size: 13.5px;
          font-weight: 500;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          cursor: pointer;
          background: transparent;
          border: none;
          font-family: inherit;
          white-space: nowrap;
          overflow: hidden;
          transition: color 0.28s ease;
          z-index: 0;
          box-sizing: border-box;
        }

        .nav-link::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #ffffff;
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: -1;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 10px;
          background: rgba(0, 0, 0, 0.18);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 1;
        }

        .nav-link:hover::before,
        .nav-link.active-dropdown::before {
          transform: scaleX(1);
        }

        .nav-link:hover::after,
        .nav-link.active-dropdown::after {
          transform: scaleX(1);
        }

        .nav-link:hover,
        .nav-link.active-dropdown {
          color: #111111;
        }

        .nav-link-label,
        .chevron {
          position: relative;
          z-index: 2;
        }

        /* ── Chevron ── */
        .chevron {
          width: 13px;
          height: 13px;
          flex-shrink: 0;
          transition: transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.2s;
          opacity: 0.65;
        }
        .chevron.open {
          transform: rotate(180deg);
        }
        .nav-link:hover .chevron,
        .nav-link.active-dropdown .chevron {
          opacity: 1;
        }

        /* ── Dropdown ── */
        .dropdown-wrap {
          position: relative;
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          left: 0;
          background: var(--dropdown-bg);
          min-width: 200px;
          list-style: none;
          margin: 0;
          padding: 0;
          opacity: 0;
          pointer-events: none;
          transform: translateY(-6px);
          transition: opacity 0.22s ease, transform 0.24s cubic-bezier(0.4,0,0.2,1);
          box-shadow: 0 12px 40px rgba(0,0,0,0.45), 0 2px 8px rgba(0,0,0,0.2);
        }

        .dropdown-menu::before {
          content: '';
          position: absolute;
          top: -8px;
          left: 28px;
          width: 16px;
          height: 8px;
          background: var(--dropdown-bg);
          clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
        }

        .dropdown-wrap:hover .dropdown-menu,
        .dropdown-menu.open {
          opacity: 1;
          pointer-events: all;
          transform: translateY(0);
        }

        .dropdown-wrap:hover .nav-link::before { transform: scaleX(1); }
        .dropdown-wrap:hover .nav-link::after  { transform: scaleX(1); }
        .dropdown-wrap:hover .nav-link         { color: #111111; }
        .dropdown-wrap:hover .chevron          { opacity: 1; transform: rotate(180deg); }

        /* ── Dropdown items ── */
        .dropdown-item { position: relative; }
        .dropdown-item + .dropdown-item::before {
          content: '';
          display: block;
          height: 1px;
          background: var(--dropdown-divider);
          margin: 0 16px;
        }
        .dropdown-item a {
          display: block;
          padding: 13px 20px;
          color: var(--dropdown-text);
          text-decoration: none;
          font-size: 13.5px;
          font-weight: 400;
          letter-spacing: 0.04em;
          position: relative;
          overflow: hidden;
          transition: color 0.2s ease;
        }
        .dropdown-item a::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--dropdown-hover-bg);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.25s cubic-bezier(0.4,0,0.2,1);
          z-index: 0;
        }
        .dropdown-item a:hover::before { transform: scaleX(1); }
        .dropdown-item a span { position: relative; z-index: 1; }

        /* ── Hire Me ── */
        .hire-btn-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 5px 10px;
        }
        .hire-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 15px 20px;
          height: 30px;
          background: #ffffff;
          color: #111111;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-family: inherit;
          white-space: nowrap;
          flex-shrink: 0;
          position: relative;
          overflow: hidden;
          transition: color 0.28s ease;
          box-sizing: border-box;
        }
        .hire-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #909090ff;
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 0;
        }
        .hire-btn:hover::before { transform: scaleX(1); }
        .hire-btn:hover         { color: #ffffff; }
        .hire-btn-label,
        .hire-arrow { position: relative; z-index: 1; }
        .hire-arrow { transition: transform 0.2s ease; }
        .hire-btn:hover .hire-arrow { transform: translateX(3px); }

        /* ── Hamburger ── */
        .hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 52px;
          height: 100%;
          gap: 5px;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0 14px;
          flex-shrink: 0;
        }
        .ham-line {
          width: 22px;
          height: 2px;
          background: var(--text-primary);
          border-radius: 1px;
          transition: transform 0.3s cubic-bezier(0.4,0,0.2,1), opacity 0.2s ease, width 0.3s ease;
          transform-origin: center;
        }
        .hamburger.open .ham-line:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .hamburger.open .ham-line:nth-child(2) { opacity: 0; width: 0; }
        .hamburger.open .ham-line:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* ── Mobile overlay ── */
        .mobile-overlay {
          position: fixed;
          inset: 0;
          top: var(--nav-h);
          background: rgba(0,0,0,0.55);
          backdrop-filter: blur(3px);
          -webkit-backdrop-filter: blur(3px);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
          z-index: 998;
        }
        .mobile-overlay.open { opacity: 1; pointer-events: all; }

        /* ── Mobile drawer ── */
        .mobile-menu {
          position: fixed;
          top: var(--nav-h);
          left: 0; right: 0;
          background: var(--nav-bg);
          z-index: 999;
          padding: 8px 16px 32px;
          transform: translateY(-10px);
          opacity: 0;
          pointer-events: none;
          transition: transform 0.3s cubic-bezier(0.4,0,0.2,1), opacity 0.25s ease;
          border-top: 1px solid var(--nav-border);
        }
        .mobile-menu.open { transform: translateY(0); opacity: 1; pointer-events: all; }

        .mobile-nav-list { list-style: none; margin: 0; padding: 0; }
        .mobile-nav-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 12px;
          color: var(--text-primary);
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          background: transparent;
          border: none;
          border-bottom: 1px solid var(--nav-border);
          font-family: inherit;
          cursor: pointer;
          width: 100%;
          text-align: left;
          transition: color 0.2s;
        }
        .mobile-nav-link:hover { color: #ffffff; }
        li:last-child .mobile-nav-link { border-bottom: none; }

        .mobile-dropdown {
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.3s cubic-bezier(0.4,0,0.2,1), opacity 0.25s ease;
          opacity: 0;
          background: #161616;
        }
        .mobile-dropdown.open { max-height: 200px; opacity: 1; }

        .mobile-dropdown-link {
          display: block;
          padding: 12px 28px;
          color: rgba(240,236,228,0.7);
          text-decoration: none;
          font-size: 13.5px;
          font-weight: 400;
          letter-spacing: 0.04em;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          transition: color 0.15s, background 0.15s;
        }
        .mobile-dropdown-link:hover { color: #ffffff; background: rgba(255,255,255,0.05); }

        .mobile-hire {
          display: block;
          margin-top: 20px;
          text-align: center;
          padding: 14px 22px;
          background: #ffffff;
          color: #111111;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-family: inherit;
          position: relative;
          overflow: hidden;
          transition: color 0.28s ease;
        }
        .mobile-hire::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #111111;
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.3s cubic-bezier(0.4,0,0.2,1);
          z-index: 0;
        }
        .mobile-hire:hover::before { transform: scaleX(1); }
        .mobile-hire:hover { color: #ffffff; }
        .mobile-hire span { position: relative; z-index: 1; }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          /* FIX 1: hide nav links AND hire btn on mobile — hamburger takes over */
          .nav-links,
          .hire-btn-wrap {
            display: none;
          }
          .hamburger { display: flex; }
          :root {
            --logo-height: 32px;
            --nav-h: calc(var(--logo-height) + 22px);
          }
          /* FIX 1: two-column grid: logo | hamburger */
          .nav-inner {
            grid-template-columns: 1fr auto;
          }
        }
      `}</style>

      <nav className={`navbar${scrolled ? " scrolled" : ""}`} role="navigation" aria-label="Main navigation">
        <div className="nav-inner">

          {/* Logo */}
          <div className="nav-logo">
            <Link href="/" aria-label="Home">
              <img src="/logo.png" alt="Logo" />
            </Link>
          </div>

          {/* Desktop nav links */}
          <ul className="nav-links" role="list">
            {NAV_ITEMS.map((item) =>
              item.dropdown ? (
                <li key={item.label} ref={dropdownRef} className="dropdown-wrap">
                  <button
                    className={`nav-link${worksOpen ? " active-dropdown" : ""}`}
                    onClick={() => setWorksOpen((v) => !v)}
                    aria-haspopup="true"
                    aria-expanded={worksOpen}
                  >
                    <span className="nav-link-label">{item.label}</span>
                    <svg
                      className={`chevron${worksOpen ? " open" : ""}`}
                      viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  <ul className={`dropdown-menu${worksOpen ? " open" : ""}`} role="menu">
                    {item.dropdown.map((sub) => (
                      <li key={sub.label} className="dropdown-item" role="none">
                        <Link href={sub.href} role="menuitem" onClick={() => setWorksOpen(false)}>
                          <span>{sub.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.label}>
                  <Link href={item.href} className="nav-link">
                    <span className="nav-link-label">{item.label}</span>
                  </Link>
                </li>
              )
            )}
          </ul>

          {/* Hire Me */}
          <div className="hire-btn-wrap">
            <Link href="/contact" className="hire-btn">
              <span className="hire-btn-label">Hire Me</span>
              <svg className="hire-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>

          {/* Hamburger (mobile only) */}
          <button
            className={`hamburger${mobileOpen ? " open" : ""}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <span className="ham-line" />
            <span className="ham-line" />
            <span className="ham-line" />
          </button>
        </div>
      </nav>

      {/* Mobile backdrop */}
      <div
        className={`mobile-overlay${mobileOpen ? " open" : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile drawer */}
      <div className={`mobile-menu${mobileOpen ? " open" : ""}`} aria-hidden={!mobileOpen}>
        <ul className="mobile-nav-list" role="list">
          {NAV_ITEMS.map((item) =>
            item.dropdown ? (
              <li key={item.label}>
                <button
                  className="mobile-nav-link"
                  onClick={() => setMobileWorksOpen((v) => !v)}
                  aria-expanded={mobileWorksOpen}
                >
                  {item.label}
                  <svg
                    className={`chevron${mobileWorksOpen ? " open" : ""}`}
                    viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div className={`mobile-dropdown${mobileWorksOpen ? " open" : ""}`}>
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      className="mobile-dropdown-link"
                      onClick={() => setMobileOpen(false)}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </li>
            ) : (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>
        <Link href="/contact" className="mobile-hire" onClick={() => setMobileOpen(false)}>
          <span>Hire Me →</span>
        </Link>
      </div>
    </>
  );
}
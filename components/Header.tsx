"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/lib/data";
import { MenuIcon, MoonIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* Add a shadow / tighter padding once the page scrolls. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close the mobile menu on Escape or when resizing to desktop. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  /* Highlight the nav link of the section currently on screen. */
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav-links a"));
    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    const so = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) =>
              l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`)
            );
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => so.observe(s));
    return () => so.disconnect();
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    root.classList.toggle("light");
    try {
      localStorage.setItem("nr-theme", root.classList.contains("light") ? "light" : "dark");
    } catch {
      /* private mode — ignore */
    }
  }

  return (
    <header className={scrolled ? "site-header scrolled" : "site-header"}>
      <div className="nav-shell">
        <a href="#home" className="logo" aria-label="Nima Rajabi — home">
          <span className="logo-mark" aria-hidden="true">NR</span>
          <span className="logo-text">
            Nima Rajabi
            <span className="logo-dot" aria-hidden="true">.</span>
          </span>
        </a>

        <nav aria-label="Primary">
          <ul className={open ? "nav-links open" : "nav-links"}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            <MoonIcon width={17} height={17} />
          </button>
          <a href={`mailto:${profile.email}`} className="resume-btn">
            Hire Me
          </a>
          <button
            id="hamburger"
            className="icon-btn"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <MenuIcon width={18} height={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

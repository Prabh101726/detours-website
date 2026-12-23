"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";

const links = [
  { href: "/fleet-owners", label: "For owners" },
  { href: "/features", label: "Features" },
  { href: "/screens", label: "App tour" },
  { href: "/ai-automation", label: "Automation" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const dropdown = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (dropdown.current && !dropdown.current.contains(event.target)) {
        dropdown.current.open = false;
      }
      if (!header.current?.contains(event.target)) setOpen(false);
    }
    const desktop = window.matchMedia("(min-width: 1024px)");
    function closeMenus() {
      setOpen(false);
      if (dropdown.current) dropdown.current.open = false;
    }
    desktop.addEventListener("change", closeMenus);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      desktop.removeEventListener("change", closeMenus);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, []);

  return (
    <header
      ref={header}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      className="fleet-header sticky z-50 pt-[env(safe-area-inset-top,0px)]"
      style={{
        background: "rgba(249,246,242,0.92)",
        backdropFilter: "blur(16px) saturate(1.4)",
        WebkitBackdropFilter: "blur(16px) saturate(1.4)",
        borderBottom: "1px solid rgba(20,18,14,0.07)",
      }}
    >
      <nav className="yard-nav h-16 flex items-center justify-between">
        <Link
          href="/"
          className="yard-brand"
          onClick={() => setOpen(false)}
        >
          Detours<span aria-hidden>.</span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          <details className="product-menu" ref={dropdown}
            onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false; }}
            onKeyDown={e => { if (e.key === "Escape") {
              e.currentTarget.open = false;
              e.currentTarget.querySelector("summary")?.focus();
            } }}>
            <summary>Product</summary>
            <div>{links.slice(1,4).map((link,i) => (
              <Link key={link.href} href={link.href} onClick={() => { if (dropdown.current) dropdown.current.open=false; }}>
                <strong>{link.label}</strong>
                <small>{["Explore the tools","Walk through a load","Meet the assistants"][i]}</small>
              </Link>
            ))}</div>
          </details>
          {links.filter(l => !["/features","/screens","/ai-automation"].includes(l.href)).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={`nav-link text-sm font-medium relative inline-flex items-center min-h-11 ${
                pathname === l.href ? "active" : ""
              }`}
            >
              {l.label}
              {pathname === l.href && (
                <span
                  className="absolute -bottom-0.5 left-0 right-0 h-px rounded-full"
                  style={{ background: "#99401c" }}
                />
              )}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center">
          <Link
            href={pathname === "/" ? "#demo" : "/contact"}
            className="demo-link text-sm px-5 py-2 inline-flex items-center"
          >
            Book a demo
          </Link>
        </div>

        <button
          ref={toggle}
          type="button"
          className="lg:hidden cursor-pointer nav-link h-11 w-11 -mr-2.5 inline-flex items-center justify-center rounded-lg"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            {open ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`lg:hidden mobile-menu ${open ? "mobile-menu-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        {/* Plain wrapper: the grid child must stay padding/border-free so the
            collapsed row can reach zero height. Styling goes inside it. */}
        <div>
          <div
            className="border-t px-6 py-4 flex flex-col gap-1 max-h-[calc(100svh-65px)] overflow-y-auto"
            style={{
              borderColor: "rgba(20,18,14,0.06)",
              background: "#f9f6f2",
            }}
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className={`nav-link text-sm font-medium min-h-11 flex items-center ${
                  pathname === l.href ? "active" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={pathname === "/" ? "#demo" : "/contact"}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="demo-link text-sm px-5 py-2.5 text-center"
            >
              Book a demo
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

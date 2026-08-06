"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, Search, ShoppingCart, User, X, ChevronDown } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { buildMainNav, type NavItem } from "@/lib/nav";

type Category = {
  id: string;
  name: string;
  slug: string;
};

export function Header({ categories }: { categories: Category[] }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>("shirts");
  const [desktopOpen, setDesktopOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openCart = useCart((s) => s.openCart);
  const items = useCart((s) => s.items);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const nav = useMemo(() => buildMainNav(categories), [categories]);

  function openDesk(id: string) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDesktopOpen(id);
  }

  function scheduleDeskClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setDesktopOpen(null), 120);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setDesktopOpen(null);
      }
    }
    function onPointer(e: MouseEvent) {
      if (!navRef.current?.contains(e.target as Node)) setDesktopOpen(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, []);

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur border-b border-black/5"
            : "bg-white border-b border-black/5"
        }`}
      >
        {/*
          Mobile (Beach): hamburger | centered logo mark | icons
          Desktop: logo + wordmark | nav | icons — one line
        */}
        <div className="mx-auto grid h-[4.25rem] max-w-7xl grid-cols-3 items-center px-4 md:px-6 lg:flex lg:h-[4.5rem] lg:gap-6">
          <div className="justify-self-start lg:contents">
            <button
              type="button"
              className="lg:hidden p-2 -ml-2 hover:opacity-70 transition-opacity"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>

          <Link
            href="/"
            className="justify-self-center flex flex-col lg:flex-row items-center gap-0.5 lg:gap-2.5 min-w-0 lg:shrink-0 lg:justify-self-auto"
          >
            <Image
              src="/logo.jpg"
              alt="Urbano Gents"
              width={100}
              height={100}
              className="h-11 w-11 md:h-14 md:w-14 lg:h-11 lg:w-11 object-contain shrink-0"
              priority
            />
            <span className="font-[family-name:var(--font-cormorant)] text-[11px] md:text-xs lg:text-lg font-medium tracking-[0.06em] lg:tracking-normal leading-none text-center lg:text-left truncate max-w-[9rem] lg:max-w-none">
              Urbano Gents
            </span>
          </Link>

          <nav
            className="hidden lg:flex flex-1 items-center justify-center min-w-0 order-none"
            aria-label="Main"
          >
            <ul className="flex items-center justify-center flex-wrap gap-x-0.5 xl:gap-x-1">
              {nav.map((item) => (
                <DesktopNavItem
                  key={item.id}
                  item={item}
                  open={desktopOpen === item.id}
                  onOpen={() => {
                    if (item.children?.length) openDesk(item.id);
                  }}
                  onClose={scheduleDeskClose}
                  onKeepOpen={() => openDesk(item.id)}
                  onToggle={() =>
                    setDesktopOpen((v) => (v === item.id ? null : item.id))
                  }
                  onNavigate={() => setDesktopOpen(null)}
                />
              ))}
            </ul>
          </nav>

          <div className="justify-self-end flex items-center gap-0.5 md:gap-1 lg:ml-0">
            <Link
              href="/shop"
              className="hidden sm:inline-flex p-2 hover:opacity-70 transition-opacity"
              aria-label="Search / Shop"
            >
              <Search className="h-5 w-5" strokeWidth={1.5} />
            </Link>
            <Link
              href="/login"
              className="p-2 hover:opacity-70 transition-opacity"
              aria-label="Account login"
            >
              <User className="h-5 w-5" strokeWidth={1.5} />
            </Link>
            <button
              type="button"
              className="relative p-2 hover:opacity-70 transition-opacity"
              aria-label="Open cart"
              onClick={openCart}
            >
              <ShoppingCart className="h-5 w-5" strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--color-accent-camel)] px-1 text-[9px] font-semibold text-white">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/45"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
          />
          <aside
            className="absolute inset-y-0 left-0 w-[88%] max-w-sm bg-white animate-slide-in-left flex flex-col shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="flex items-center justify-between px-5 h-16 border-b border-black/8 shrink-0">
              <span className="font-[family-name:var(--font-cormorant)] text-xl font-medium tracking-[0.04em]">
                Menu
              </span>
              <button
                type="button"
                className="p-2 -mr-2"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="divide-y divide-black/8">
                {nav.map((item) => {
                  const hasKids = Boolean(item.children?.length);
                  const expanded = openSection === item.id;
                  return (
                    <li key={item.id} className="py-1">
                      {hasKids ? (
                        <>
                          <button
                            type="button"
                            className="flex w-full items-center justify-between py-3.5 text-left"
                            aria-expanded={expanded}
                            onClick={() =>
                              setOpenSection(expanded ? null : item.id)
                            }
                          >
                            <span className="font-[family-name:var(--font-cormorant)] text-[1.35rem] font-medium tracking-[0.02em]">
                              {item.label}
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 text-[var(--color-text-muted)] transition-transform duration-300 ${
                                expanded ? "rotate-180" : ""
                              }`}
                              strokeWidth={1.5}
                            />
                          </button>
                          <div
                            className={`overflow-hidden transition-all duration-300 ${
                              expanded ? "max-h-96 pb-3" : "max-h-0"
                            }`}
                          >
                            <ul className="pl-1 space-y-0.5">
                              {item.children!.map((child) => (
                                <li key={child.href + child.label}>
                                  <Link
                                    href={child.href}
                                    className="block py-2 text-[15px] tracking-[0.025em] text-[var(--color-text-muted)] hover:text-black"
                                    onClick={() => setDrawerOpen(false)}
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </>
                      ) : (
                        <Link
                          href={item.href || "/"}
                          className={`block py-3.5 font-[family-name:var(--font-cormorant)] text-[1.35rem] font-medium tracking-[0.02em] hover:text-[var(--color-accent-camel)] ${
                            item.id === "sale" ? "text-[var(--color-sale-red)]" : ""
                          }`}
                          onClick={() => setDrawerOpen(false)}
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
                <li className="pt-4 space-y-1">
                  <Link
                    href="/about"
                    className="block py-2 text-sm text-[var(--color-text-muted)]"
                    onClick={() => setDrawerOpen(false)}
                  >
                    About us
                  </Link>
                  <Link
                    href="/contact"
                    className="block py-2 text-sm text-[var(--color-text-muted)]"
                    onClick={() => setDrawerOpen(false)}
                  >
                    Contact
                  </Link>
                  <Link
                    href="/login"
                    className="block py-2 text-sm text-[var(--color-text-muted)]"
                    onClick={() => setDrawerOpen(false)}
                  >
                    Login
                  </Link>
                </li>
              </ul>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}

function DesktopNavItem({
  item,
  open,
  onOpen,
  onClose,
  onKeepOpen,
  onToggle,
  onNavigate,
}: {
  item: NavItem;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onKeepOpen: () => void;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const isDropdown = Boolean(item.children?.length);
  const isSale = item.id === "sale";

  if (!isDropdown) {
    return (
      <li>
        <Link
          href={item.href || "/"}
          className={`nav-link-font inline-flex items-center px-3 py-3.5 transition-colors ${
            isSale
              ? "text-[var(--color-sale-red)] hover:opacity-80"
              : "hover:text-[var(--color-accent-camel)]"
          }`}
        >
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        className={`nav-link-font inline-flex items-center gap-1 px-3 py-3.5 transition-colors ${
          open ? "text-[var(--color-accent-camel)]" : "hover:text-[var(--color-accent-camel)]"
        }`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={onToggle}
      >
        {item.label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
          strokeWidth={1.5}
        />
      </button>
      {open && (
        <div
          className="absolute left-1/2 -translate-x-1/2 top-full pt-0 z-50"
          onMouseEnter={onKeepOpen}
          onMouseLeave={onClose}
        >
          <div className="min-w-[220px] bg-white border border-black/8 shadow-xl py-2">
            {item.children!.map((child) => (
              <Link
                key={child.href + child.label}
                href={child.href}
                className="block px-4 py-2.5 text-sm tracking-[0.02em] hover:bg-[var(--color-bg-offwhite)] hover:text-[var(--color-accent-camel)]"
                onClick={onNavigate}
              >
                {child.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </li>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "@/components/ui/Container";
import { WhatsAppIcon, PhoneIcon, pageIcons } from "@/components/ui/icons";
import type { MenuItem } from "@/utils/navigation-menu";

type MobileMenuProps = {
  menuItems: MenuItem[];
  callLink: string;
  callLabel: string;
  whatsAppLink: string;
  menuLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
};

const DELAY_BEFORE_FIRST_ITEM_IN_MS = 220;
const DELAY_BETWEEN_ITEMS_IN_MS = 70;

// One line of the menu button. All three share the same look and only move differently.
const menuLineClassName =
  "absolute left-3 right-3 top-1/2 -mt-px h-0.5 rounded-full bg-current transition duration-300 ease-smooth";

/** "/en/services/" and "/en/services" are the same page. */
function isSamePage(menuLink: string, currentPath: string): boolean {
  return menuLink.replace(/\/$/, "") === currentPath.replace(/\/$/, "");
}

/** Items slide in one after another: the first one right away, each next one a little later. */
function buildItemDelay(itemNumber: number): number {
  return DELAY_BEFORE_FIRST_ITEM_IN_MS + itemNumber * DELAY_BETWEEN_ITEMS_IN_MS;
}

/** Menu button and sliding page list, shown on phones, tablets and small laptops (under 1280px). */
export default function MobileMenu({
  menuItems,
  callLink,
  callLabel,
  whatsAppLink,
  menuLabel,
  openMenuLabel,
  closeMenuLabel,
}: MobileMenuProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const currentPath = usePathname();
  // The one menu item being pointed at or pressed. Only this item shows the hover effects.
  const [highlightedItemLink, setHighlightedItemLink] = useState<string | null>(null);

  // Escape closes the menu (tablets with a keyboard, accessibility tools).
  useEffect(() => {
    if (!isMenuOpen) return;

    function closeMenuOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    document.addEventListener("keydown", closeMenuOnEscape);
    return () => document.removeEventListener("keydown", closeMenuOnEscape);
  }, [isMenuOpen]);

  function toggleMenu() {
    setIsMenuOpen((wasOpen) => !wasOpen);
    setHighlightedItemLink(null);
  }

  function highlightItem(itemLink: string) {
    setHighlightedItemLink(itemLink);
  }

  function stopHighlightingItem() {
    setHighlightedItemLink(null);
  }

  function closeMenu() {
    setIsMenuOpen(false);
    setHighlightedItemLink(null);
  }

  return (
    <div className="xl:hidden">
      {/* Three lines that turn into a cross when the menu opens. */}
      <button
        type="button"
        onClick={toggleMenu}
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? closeMenuLabel : openMenuLabel}
        className="relative h-11 w-11 rounded-xl bg-brand-50 text-brand-800 transition duration-300 ease-smooth hover:bg-brand-100 active:scale-90"
      >
        <span className={`${menuLineClassName} ${isMenuOpen ? "rotate-45" : "-translate-y-1.5"}`} />
        <span className={`${menuLineClassName} ${isMenuOpen ? "scale-x-0 opacity-0" : ""}`} />
        <span className={`${menuLineClassName} ${isMenuOpen ? "-rotate-45" : "translate-y-1.5"}`} />
      </button>

      {/* Dark glass behind the menu. Tapping it closes the menu. */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`absolute inset-x-0 top-full h-dvh bg-brand-950/50 backdrop-blur-md transition-opacity duration-300 ease-smooth ${
          isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* The panel is always on the page, so it can slide and fade both when opening and closing. It is solid, so the page behind never shows through. */}
      <nav
        aria-label={menuLabel}
        inert={!isMenuOpen}
        className={`absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto sm:max-h-[calc(100dvh-5rem)] rounded-b-[2rem] bg-linear-to-b from-brand-900 to-brand-950 text-white shadow-lift transition-[clip-path,visibility] duration-700 ease-smooth ${
          isMenuOpen
            ? "visible [clip-path:circle(200%_at_calc(100%_-_1.75rem)_0)]"
            : "invisible [clip-path:circle(0%_at_calc(100%_-_1.75rem)_0)]"
        }`}
      >
        {/* Soft glowing light in the corners, for depth. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-accent-400/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-brand-400/25 blur-3xl"
        />

        <Container className="relative py-5">
          {/* Page tiles: Home is a wide tile, the rest sit two in a row. */}
          <ul className="grid grid-cols-2 gap-3">
            {menuItems.map((menuItem, itemNumber) => {
              const isCurrentPage = isSamePage(menuItem.link, currentPath);
              const isHome = itemNumber === 0;
              const PageIcon = pageIcons[menuItem.icon];
              const isHighlighted = highlightedItemLink === menuItem.link;

              return (
                <li
                  key={menuItem.link}
                  style={{ transitionDelay: isMenuOpen ? `${buildItemDelay(itemNumber)}ms` : "0ms" }}
                  className={`transition duration-700 ease-spring ${isHome ? "col-span-2" : ""} ${
                    isMenuOpen
                      ? "translate-y-0 rotate-0 scale-100 opacity-100"
                      : "translate-y-8 -rotate-3 scale-90 opacity-0"
                  }`}
                >
                  <Link
                    href={menuItem.link}
                    onClick={closeMenu}
                    aria-current={isCurrentPage ? "page" : undefined}
                    onPointerEnter={() => highlightItem(menuItem.link)}
                    onPointerDown={() => highlightItem(menuItem.link)}
                    onPointerLeave={stopHighlightingItem}
                    onPointerCancel={stopHighlightingItem}
                    onFocus={() => highlightItem(menuItem.link)}
                    onBlur={stopHighlightingItem}
                    className={`relative flex items-center gap-3 overflow-hidden rounded-2xl border p-3 text-[15px] font-semibold transition duration-300 ease-smooth before:pointer-events-none before:absolute before:inset-y-0 before:-left-full before:w-1/2 before:-skew-x-12 before:bg-white/25 ${
                      isCurrentPage
                        ? "border-transparent bg-linear-to-br from-accent-300 to-accent-500 text-brand-950 shadow-lg shadow-accent-500/30"
                        : "border-white/10 bg-white/5 text-white"
                    } ${
                      isHighlighted
                        ? "-translate-y-1 scale-[1.03] border-accent-400/70 shadow-xl shadow-black/30 before:animate-shine"
                        : ""
                    }`}
                  >
                    {/* Gold colour that floods the tile from the left. Only on the tile being pointed at. */}
                    {!isCurrentPage && (
                      <span
                        className={`absolute inset-0 origin-left bg-linear-to-r from-accent-400/40 to-accent-400/5 transition-transform duration-500 ease-smooth ${
                          isHighlighted ? "scale-x-100" : "scale-x-0"
                        }`}
                        aria-hidden="true"
                      />
                    )}

                    {/* Icon box: turns gold, tilts and grows with a little bounce. */}
                    <span
                      className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition duration-500 ease-spring ${
                        isCurrentPage
                          ? "bg-white/50"
                          : isHighlighted
                            ? "bg-accent-400 text-brand-950"
                            : "bg-white/10 text-accent-300"
                      } ${isHighlighted ? "rotate-12 scale-125" : ""}`}
                      aria-hidden="true"
                    >
                      <PageIcon width={22} height={22} />
                    </span>

                    <span
                      className={`relative min-w-0 flex-1 leading-tight transition duration-300 ease-smooth ${
                        isHighlighted ? "translate-x-1.5" : ""
                      }`}
                    >
                      {menuItem.label}
                    </span>

                    {/* Arrow slides in from the left. */}
                    <span
                      className={`relative transition duration-300 ease-spring ${
                        isCurrentPage
                          ? "opacity-70"
                          : isHighlighted
                            ? "translate-x-0 text-accent-300 opacity-100"
                            : "-translate-x-2 text-accent-300 opacity-0"
                      }`}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Quick contact buttons, always one tap away. */}
          <div
            style={{ transitionDelay: isMenuOpen ? `${buildItemDelay(menuItems.length)}ms` : "0ms" }}
            className={`mt-5 grid grid-cols-2 gap-3 transition duration-700 ease-spring ${
              isMenuOpen ? "translate-y-0 scale-100 opacity-100" : "translate-y-8 scale-90 opacity-0"
            }`}
          >
            <a
              href={callLink}
              className="flex items-center justify-center gap-2 rounded-xl bg-accent-400 px-3 py-3.5 font-semibold text-brand-950 shadow-md shadow-accent-500/40 transition duration-300 ease-smooth hover:-translate-y-1 hover:scale-105 active:scale-95"
            >
              <PhoneIcon width={20} height={20} />
              {callLabel}
            </a>
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-3 py-3.5 font-semibold text-white backdrop-blur-md transition duration-300 ease-smooth hover:-translate-y-1 hover:scale-105 hover:bg-white/20 active:scale-95"
            >
              <WhatsAppIcon width={20} height={20} />
              WhatsApp
            </a>
          </div>
        </Container>
      </nav>
    </div>
  );
}

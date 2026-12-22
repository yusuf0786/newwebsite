"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useId, useRef } from "react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

function NavLinks({
  pathname,
  onNavigate,
}: {
  pathname: string | null;
  onNavigate: () => void;
}) {
  return (
    <>
      {NAV_ITEMS.map((item) => {
        const isCurrent =
          pathname !== null &&
          (item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`));

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className="nav-link"
              aria-current={isCurrent ? "page" : undefined}
              onClick={onNavigate}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </>
  );
}

function ActiveNavLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  return <NavLinks pathname={pathname} onNavigate={onNavigate} />;
}

export function SiteHeader() {
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;

    if (!header || !inner || !menu) {
      return;
    }

    let rafId = 0;
    let isWide = header.classList.contains("is-wide");
    let collapsedWidth = header.clientWidth;

    const measure = (force = false) => {
      const currentWidth = header.clientWidth;

      if (!force && !isWide && currentWidth <= collapsedWidth) {
        return;
      }

      const wasOpen =
        !isWide &&
        menu.hasAttribute("popover") &&
        menu.matches(":popover-open");

      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fits = inner.scrollWidth <= inner.clientWidth;
      isWide = fits;

      if (fits) {
        header.classList.add("is-wide");
        menu.removeAttribute("popover");
      } else {
        collapsedWidth = currentWidth;
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        if (wasOpen) {
          try {
            menu.showPopover();
          } catch {
            // Ignore if popover API is unavailable or already open.
          }
        }
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    const observer = new ResizeObserver(() => {
      measure(false);
    });

    observer.observe(header);
    observer.observe(menu);

    measure(true);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        measure(true);
      });
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const handleNavigate = () => {
    const menu = menuRef.current;
    if (menu && menu.hasAttribute("popover") && menu.matches(":popover-open")) {
      menu.hidePopover();
    }
  };

  return (
    <header ref={headerRef} className="site-header">
      <div ref={innerRef} className="header-inner">
        <Link
          href={"/"}
          className="logo w-[36] h-[36]"
          aria-label="Yusuf Logo"
          onClick={handleNavigate}
        >
          <svg  viewBox="0 0 1000 1000" width="36" height="36">
          <g fill="#000000">
            <path d="M 154.88 379.62 L 514.73 171.86 L 708.50 283.73 L 708.50 603.36 L 544.20 698.22 L 597.78 729.15 L 762.07 634.30 L 762.07 252.80 L 514.73 110.00 L 154.88 317.76 Z"/>
            <path d="M 791.54 235.79 L 791.54 651.31 L 597.78 763.18 L 320.97 603.36 L 320.97 413.65 L 267.39 444.58 L 267.39 634.30 L 597.78 825.04 L 845.12 682.24 L 845.12 266.72 Z"/>
            <path d="M 597.78 859.07 L 237.93 651.31 L 237.93 427.57 L 514.73 267.75 L 679.03 362.61 L 679.03 300.75 L 514.73 205.89 L 184.35 396.64 L 184.35 682.24 L 544.20 890.00 Z"/>
          </g>
        </svg>
        <span className="sr-only">Yusuf Logo</span>
      </Link>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            popoverTarget={menuId}
            popoverTargetAction="toggle"
            aria-controls={menuId}
          >
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M2 4h12M2 8h12M2 12h12"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="square"
              />
            </svg>
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id={menuId}
            className="site-menu w-full"
            popover="auto"
          >
            <Suspense
              fallback={
                <NavLinks pathname={null} onNavigate={handleNavigate} />
              }
            >
              <ActiveNavLinks onNavigate={handleNavigate} />
            </Suspense>
          </ul>
        </nav>
      </div>
    </header>
  );
}

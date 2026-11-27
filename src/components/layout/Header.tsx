"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import type { Feature, NavContent, Solution } from "@/content/types";
import { loginUrl, signupUrl } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { LocaleSwitcher } from "./LocaleSwitcher";

interface HeaderProps {
  locale: AppLocale;
  nav: NavContent;
  features: Feature[];
  solutions: Solution[];
}

type MenuKey = "product" | "solutions" | "resources" | null;

export function Header({ locale, nav, features, solutions }: HeaderProps) {
  const t = useTranslations("ui");
  const pathname = usePathname();
  const [open, setOpen] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtons = useRef<Partial<Record<Exclude<MenuKey, null>, HTMLButtonElement | null>>>({});
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);

  const getStartedHref = signupUrl ?? "/get-started";
  const getStartedLabel = signupUrl ? nav.getStarted : nav.earlyAccess;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change.
  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Keep keyboard focus inside the header while the mobile drawer is open (body scroll is locked).
      if (e.key === "Tab" && mobileOpen && headerRef.current) {
        const focusable = Array.from(
          headerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'),
        ).filter((el) => el.offsetParent !== null);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        const active = document.activeElement;
        if (!headerRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
        return;
      }
      if (e.key !== "Escape") return;
      // Return focus to the control that opened the panel so it is not dropped on <body>.
      if (open) {
        menuButtons.current[open]?.focus();
        setOpen(null);
      }
      if (mobileOpen) {
        mobileButtonRef.current?.focus();
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open, mobileOpen]);

  const scheduleClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 140);
  }, []);
  const cancelClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  // Close a mega panel when keyboard focus leaves it (WCAG 1.4.13 dismissible).
  const closeOnFocusOut = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(null);
  };

  const menuButton = (key: Exclude<MenuKey, null>, label: string, activePrefix: string) => (
    <button
      type="button"
      ref={(el) => {
        menuButtons.current[key] = el;
      }}
      aria-expanded={open === key}
      aria-controls={`${key}-menu`}
      onClick={() => setOpen(open === key ? null : key)}
      onMouseEnter={() => {
        cancelClose();
        setOpen(key);
      }}
      onMouseLeave={scheduleClose}
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-forest-900/5",
        (open === key || isActive(activePrefix)) && "text-forest-900",
        open !== key && !isActive(activePrefix) && "text-ink-700",
      )}
    >
      {label}
      <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open === key && "rotate-180")} aria-hidden="true" />
    </button>
  );

  const plainLink = (href: string, label: string) => (
    <Link
      href={href}
      className={cn(
        "rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-forest-900/5",
        isActive(href) ? "text-forest-900" : "text-ink-700",
      )}
      aria-current={isActive(href) ? "page" : undefined}
    >
      {label}
    </Link>
  );

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        // No backdrop-filter while the mobile panel is open: it would become the containing block for the fixed panel.
        mobileOpen ? "border-forest-900/8 bg-cream" : scrolled || open ? "border-forest-900/8 bg-cream/85 backdrop-blur-xl" : "border-transparent bg-cream/0",
      )}
    >
      <nav ref={navRef} aria-label={t("mainNavigation")} className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 rounded-md" aria-label="Zameel">
          <Logo locale={locale} />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-0.5 lg:flex">
          <div className="relative" onMouseEnter={cancelClose} onMouseLeave={scheduleClose} onBlur={closeOnFocusOut}>
            {menuButton("product", nav.product, "/product")}
            {open === "product" ? (
              <MegaPanel id="product-menu">
                <div className="grid grid-cols-[1.1fr_2fr] gap-6">
                  <div className="rounded-2xl bg-forest-900 p-6 text-cream-50">
                    <p className="eyebrow text-mint-300">{nav.productMenuTitle}</p>
                    <p className="mt-3 text-lg font-semibold leading-snug">{nav.productMenuDescription}</p>
                    <Link href="/product" className="mt-6 inline-flex text-sm font-semibold text-mint-300 underline-offset-4 hover:underline">
                      {nav.allFeatures}
                    </Link>
                  </div>
                  <ul className="grid grid-cols-2 gap-1" role="list">
                    {features.map((f) => (
                      <li key={f.slug}>
                        <Link
                          href={`/product/${f.slug}`}
                          className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-forest-900/5"
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-mint-100 text-forest-700">
                            <Icon name={f.icon} className="h-4 w-4" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-forest-900">{f.name}</span>
                            <span className="mt-0.5 block text-xs leading-snug text-ink-500">{f.heading}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </MegaPanel>
            ) : null}
          </div>

          <div className="relative" onMouseEnter={cancelClose} onMouseLeave={scheduleClose} onBlur={closeOnFocusOut}>
            {menuButton("solutions", nav.solutions, "/solutions")}
            {open === "solutions" ? (
              <MegaPanel id="solutions-menu" narrow>
                <p className="eyebrow mb-1 px-3">{nav.solutionsMenuTitle}</p>
                <p className="mb-3 px-3 text-sm text-ink-500">{nav.solutionsMenuDescription}</p>
                <ul className="grid gap-1" role="list">
                  {solutions.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/solutions/${s.slug}`} className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-forest-900/5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-mint-100 text-forest-700">
                          <Icon name={s.icon} className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-semibold text-forest-900">{s.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </MegaPanel>
            ) : null}
          </div>

          {plainLink("/how-it-works", nav.howItWorks)}
          {plainLink("/pricing", nav.pricing)}

          <div className="relative" onMouseEnter={cancelClose} onMouseLeave={scheduleClose} onBlur={closeOnFocusOut}>
            {menuButton("resources", nav.resources, "/resources")}
            {open === "resources" ? (
              <MegaPanel id="resources-menu" narrow>
                <ul className="grid gap-1" role="list">
                  {nav.resourcesMenu.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href} className="block rounded-xl p-3 transition-colors hover:bg-forest-900/5">
                        <span className="block text-sm font-semibold text-forest-900">{r.label}</span>
                        <span className="mt-0.5 block text-xs text-ink-500">{r.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </MegaPanel>
            ) : null}
          </div>

          {plainLink("/about", nav.about)}
        </div>

        <div className="flex items-center gap-2">
          <LocaleSwitcher locale={locale} label={nav.switchLocale} short={nav.switchLocaleShort} />
          {loginUrl ? (
            <a href={loginUrl} className="btn-ghost hidden px-3.5 py-2 lg:inline-flex" rel="noopener">
              {nav.login}
            </a>
          ) : null}
          <Link href="/contact" className="btn-secondary hidden px-4 py-2 xl:inline-flex">
            {nav.bookDemo}
          </Link>
          {signupUrl ? (
            <a href={getStartedHref} className="btn-primary hidden px-4 py-2 sm:inline-flex" rel="noopener">
              {getStartedLabel}
            </a>
          ) : (
            <Link href={getStartedHref} className="btn-primary hidden px-4 py-2 sm:inline-flex">
              {getStartedLabel}
            </Link>
          )}
          <button
            type="button"
            ref={mobileButtonRef}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-forest-900 hover:bg-forest-900/5 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? nav.closeMenu : nav.openMenu}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "lg:hidden",
          mobileOpen ? "fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-forest-900/8 bg-cream" : "hidden",
        )}
      >
        <div className="px-4 py-4 sm:px-6">
          <MobileGroup label={nav.product}>
            {features.map((f) => (
              <li key={f.slug}>
                <Link href={`/product/${f.slug}`} className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium text-ink-700 hover:bg-forest-900/5">
                  <Icon name={f.icon} className="h-4 w-4 text-forest-600" />
                  {f.name}
                </Link>
              </li>
            ))}
          </MobileGroup>
          <MobileGroup label={nav.solutions}>
            {solutions.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium text-ink-700 hover:bg-forest-900/5">
                  <Icon name={s.icon} className="h-4 w-4 text-forest-600" />
                  {s.name}
                </Link>
              </li>
            ))}
          </MobileGroup>
          <ul className="divide-y divide-forest-900/8 border-b border-forest-900/8" role="list">
            {(
              [
                ["/how-it-works", nav.howItWorks],
                ["/pricing", nav.pricing],
                ["/about", nav.about],
              ] as const
            ).map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="block py-3.5 text-base font-semibold text-forest-900">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <MobileGroup label={nav.resources}>
            {nav.resourcesMenu.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="block rounded-lg px-2 py-2.5 text-sm font-medium text-ink-700 hover:bg-forest-900/5">
                  {r.label}
                </Link>
              </li>
            ))}
          </MobileGroup>
          <div className="mt-6 flex flex-col gap-3">
            {signupUrl ? (
              <a href={getStartedHref} className="btn-primary w-full" rel="noopener">
                {getStartedLabel}
              </a>
            ) : (
              <Link href={getStartedHref} className="btn-primary w-full">
                {getStartedLabel}
              </Link>
            )}
            {loginUrl ? (
              <a href={loginUrl} className="btn-secondary w-full" rel="noopener">
                {nav.login}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}

function MegaPanel({ id, children, narrow = false }: { id: string; children: React.ReactNode; narrow?: boolean }) {
  return (
    <div
      id={id}
      className={cn(
        "absolute start-0 top-full z-50 pt-2 animate-fade-up",
        narrow ? "w-[22rem]" : "w-[46rem]",
      )}
      style={{ animationDuration: "180ms" }}
    >
      <div className="rounded-3xl border border-forest-900/8 bg-white p-4 shadow-lift">{children}</div>
    </div>
  );
}

function MobileGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-forest-900/8">
      <summary className="flex cursor-pointer items-center justify-between py-3.5 text-base font-semibold text-forest-900">
        {label}
        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <ul className="grid gap-0.5 pb-3" role="list">
        {children}
      </ul>
    </details>
  );
}

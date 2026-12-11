import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { BrandMark } from "@/components/brand/BrandMark";
import { ActionLink } from "@/components/ui/action-link";
import { contactUrl, navigation } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className={cn("site-header", scrolled && "site-header--scrolled")}>
      <div className="site-header__inner">
        <a href="#inicio" className="site-header__brand" aria-label="Império Digital — início">
          <BrandMark />
        </a>
        <nav className="site-header__nav" aria-label="Navegação principal">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="site-header__action">
          <ActionLink href={contactUrl} external variant="primary" magnetic={false}>
            Solicitar orçamento
          </ActionLink>
        </div>
        <button
          type="button"
          className="site-header__menu-button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <div id="mobile-navigation" className={cn("mobile-menu", menuOpen && "mobile-menu--open")}>
        <nav aria-label="Navegação móvel">
          {navigation.map((item, index) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              <span>0{index + 1}</span>
              {item.label}
            </a>
          ))}
          <ActionLink href={contactUrl} external className="mobile-menu__cta">
            Solicitar orçamento
          </ActionLink>
        </nav>
      </div>
    </header>
  );
}

import { Instagram } from "lucide-react";

import { BrandMark } from "@/components/brand/BrandMark";
import { navigation, services, siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a href="#inicio" aria-label="Voltar ao início">
              <BrandMark />
            </a>
            <p>Design, identidade visual e conteúdo para marcas que querem comunicar melhor.</p>
          </div>
          <div className="site-footer__column">
            <span>NAVEGAÇÃO</span>
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="site-footer__column">
            <span>SERVIÇOS</span>
            {services.map((service) => (
              <a key={service.number} href="#servicos">
                {service.title}
              </a>
            ))}
          </div>
          <div className="site-footer__column site-footer__contact">
            <span>CONTATO</span>
            <a href={siteConfig.instagram.url} target="_blank" rel="noreferrer">
              <Instagram aria-hidden="true" />
              {siteConfig.instagram.handle}
            </a>
            <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp
              <br />
              {siteConfig.whatsappDisplay}
            </a>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} IMPÉRIO DIGITAL. TODOS OS DIREITOS RESERVADOS.</span>
          <a href="#inicio">VOLTAR AO TOPO ↑</a>
        </div>
      </div>
    </footer>
  );
}

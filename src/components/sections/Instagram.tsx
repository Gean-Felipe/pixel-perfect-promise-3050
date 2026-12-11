import { Instagram as InstagramIcon, ArrowUpRight } from "lucide-react";

import { BrandMark } from "@/components/brand/BrandMark";
import { ActionLink } from "@/components/ui/action-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";

export function Instagram() {
  return (
    <section className="instagram-section section-space">
      <div className="page-shell">
        <SectionHeading
          number="05"
          eyebrow="INSTAGRAM"
          title={
            <>
              ACOMPANHE NOSSA
              <br />
              <em>CRIATIVIDADE.</em>
            </>
          }
        />
        <div className="instagram-section__layout">
          <div className="instagram-profile" data-reveal>
            <div className="instagram-profile__avatar">
              <BrandMark compact />
            </div>
            <span className="instagram-profile__label">PERFIL OFICIAL</span>
            <h3>Império Digital</h3>
            <p>{siteConfig.instagram.handle}</p>
            <ActionLink href={siteConfig.instagram.url} external>
              Seguir no Instagram
            </ActionLink>
          </div>
          <div className="instagram-feed">
            {[1, 2, 3].map((item) => (
              <a
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noreferrer"
                className="instagram-placeholder"
                key={item}
                data-reveal
                aria-label={`Abrir o Instagram oficial da Império Digital, espaço ${item} para publicação real`}
              >
                <InstagramIcon aria-hidden="true" />
                <span>
                  PUBLICAÇÃO REAL
                  <br />
                  EM BREVE
                </span>
                <small>0{item} / FEED</small>
                <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
            <p data-reveal>
              Este espaço está preparado para receber publicações reais por integração autorizada ou
              links oficiais do perfil.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

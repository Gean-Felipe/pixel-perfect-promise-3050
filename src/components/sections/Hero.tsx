import { ArrowDown } from "lucide-react";

import { ArrowSculpture } from "@/components/brand/ArrowSculpture";
import { ActionLink } from "@/components/ui/action-link";
import { contactUrl } from "@/config/site";
import { useSpotlightInteraction } from "@/hooks/use-interactions";

export function Hero() {
  const onSpotlight = useSpotlightInteraction();
  return (
    <section id="inicio" className="hero spotlight-surface" onPointerMove={onSpotlight}>
      <div className="hero__grid" aria-hidden="true" />
      <div className="particles" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => (
          <i key={index} />
        ))}
      </div>
      <ArrowSculpture />
      <div className="hero__inner page-shell">
        <div className="hero__eyebrow" data-hero-fade>
          <span className="status-dot" />
          <span>ESTÚDIO CRIATIVO</span>
          <span>BRANDING • DIGITAL • CONTEÚDO</span>
        </div>
        <h1 className="hero__title" aria-label="Ideias que movem marcas.">
          <span className="hero__line">
            <span data-hero-word>IDEIAS QUE</span>
          </span>
          <span className="hero__line hero__line--accent">
            <span data-hero-word>MOVEM</span>
          </span>
          <span className="hero__line hero__line--last">
            <span data-hero-word>MARCAS.</span>
          </span>
        </h1>
        <div className="hero__bottom">
          <p data-hero-fade>
            Design estratégico, identidade visual e marketing digital para empresas que querem se
            destacar e conquistar novos clientes.
          </p>
          <div className="hero__actions" data-hero-fade>
            <ActionLink href="#servicos">CONHEÇA NOSSOS SERVIÇOS</ActionLink>
            <ActionLink href={contactUrl} external variant="secondary">
              FALE COM A IMPÉRIO
            </ActionLink>
          </div>
        </div>
        <a
          href="#sobre"
          className="hero__scroll"
          data-hero-fade
          aria-label="Rolar para conhecer a Império Digital"
        >
          <span>DESCUBRA</span>
          <ArrowDown aria-hidden="true" />
        </a>
      </div>
      <span className="hero__edition" data-hero-fade>
        IMPÉRIO® / 2026
      </span>
    </section>
  );
}

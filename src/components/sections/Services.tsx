import { ArrowUpRight, Play } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/config/site";
import { useSpotlightInteraction } from "@/hooks/use-interactions";

function ServiceArtwork({ number }: { number: string }) {
  return (
    <div className={`service-art service-art--${number}`} aria-hidden="true">
      <span className="service-art__frame" />
      <span className="service-art__line" />
      <span className="service-art__circle">{number === "03" && <Play />}</span>
      <strong>
        {number === "01" ? "Aa" : number === "02" ? "↗" : number === "03" ? "00:15" : "ID"}
      </strong>
    </div>
  );
}

export function Services() {
  const onSpotlight = useSpotlightInteraction();
  return (
    <section
      id="servicos"
      className="services section-space spotlight-surface"
      onPointerMove={onSpotlight}
    >
      <div className="page-shell">
        <SectionHeading
          number="02"
          eyebrow="O QUE FAZEMOS"
          title={
            <>
              SOLUÇÕES CRIATIVAS PARA
              <br />
              MARCAS QUE QUEREM <em>CRESCER.</em>
            </>
          }
          description="Do primeiro olhar ao último detalhe, criamos comunicação visual com propósito e personalidade."
        />
        <div className="services__grid">
          {services.map((service) => (
            <article
              key={service.number}
              className="service-card"
              data-layout={service.layout}
              data-reveal
            >
              <div className="service-card__top">
                <span className="service-card__number">/{service.number}</span>
                <span className="service-card__tag">{service.tag}</span>
              </div>
              <ServiceArtwork number={service.number} />
              <div className="service-card__content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ArrowUpRight aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

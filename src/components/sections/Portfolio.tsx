import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";

import { PortfolioArtwork } from "@/components/portfolio/PortfolioArtwork";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  filterPortfolio,
  portfolioCategories,
  type PortfolioFilter,
  type PortfolioItem,
} from "@/config/site";
import { useTiltInteraction } from "@/hooks/use-interactions";

export function Portfolio() {
  const [filter, setFilter] = useState<PortfolioFilter>("Todos");
  const [selected, setSelected] = useState<PortfolioItem | null>(null);
  const visibleItems = filterPortfolio(filter);
  const tiltProps = useTiltInteraction();

  useEffect(() => {
    let cancelled = false;
    const frame = window.requestAnimationFrame(() => {
      void import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [filter]);

  return (
    <section id="portfolio" className="portfolio section-space">
      <div className="page-shell">
        <SectionHeading
          number="03"
          eyebrow="PORTFÓLIO"
          title={
            <>
              TRABALHOS QUE
              <br />
              <em>FALAM POR SI.</em>
            </>
          }
          description="Uma seleção de projetos reais da Império Digital, ao lado de espaços preparados para os próximos trabalhos."
        />
        <div
          className="portfolio__filters"
          role="group"
          aria-label="Filtrar portfólio por categoria"
          data-reveal
        >
          {portfolioCategories.map((category) => (
            <button
              type="button"
              key={category}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
              <span>{filterPortfolio(category).length.toString().padStart(2, "0")}</span>
            </button>
          ))}
        </div>
        <div className="portfolio__grid" key={filter}>
          {visibleItems.map((item) => (
            <button
              type="button"
              className="portfolio-card"
              key={item.id}
              onClick={() => setSelected(item)}
              data-cursor="view"
              data-mask-reveal
              {...tiltProps}
              aria-label={
                item.placeholder
                  ? `Abrir espaço reservado para ${item.category}`
                  : `Abrir projeto ${item.title}`
              }
            >
              <PortfolioArtwork item={item} />
              <span className="portfolio-card__info">
                <span>
                  <small>
                    {item.category} · {item.placeholder ? "Demonstração" : "Projeto real"}
                  </small>
                  <strong>{item.title}</strong>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
        <p className="portfolio__notice" data-reveal>
          As artes identificadas como projetos reais foram fornecidas pela Império Digital. Os
          demais espaços são demonstrações visuais de layout e poderão ser substituídos por novos
          trabalhos.
        </p>
      </div>

      <Dialog.Root open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="portfolio-modal__overlay" />
          <Dialog.Content className="portfolio-modal__content">
            {selected && (
              <>
                <div className="portfolio-modal__art">
                  <PortfolioArtwork item={selected} expanded />
                </div>
                <div className="portfolio-modal__details">
                  <div>
                    <Dialog.Title>{selected.title}</Dialog.Title>
                    <Dialog.Description>
                      {selected.placeholder
                        ? `Espaço reservado para um projeto real de ${selected.format.toLowerCase()}.`
                        : selected.format}
                    </Dialog.Description>
                  </div>
                  <span>{selected.placeholder ? "DEMONSTRAÇÃO DE LAYOUT" : "PROJETO REAL"}</span>
                </div>
              </>
            )}
            <Dialog.Close className="portfolio-modal__close" aria-label="Fechar visualização">
              <X aria-hidden="true" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}

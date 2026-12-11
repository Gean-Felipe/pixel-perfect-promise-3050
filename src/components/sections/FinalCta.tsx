import { ActionLink } from "@/components/ui/action-link";
import { contactUrl } from "@/config/site";
import { useSpotlightInteraction } from "@/hooks/use-interactions";

export function FinalCta() {
  const onSpotlight = useSpotlightInteraction();
  return (
    <section
      id="contato"
      className="final-cta section-space spotlight-surface"
      onPointerMove={onSpotlight}
    >
      <div className="final-cta__arrow" data-parallax aria-hidden="true">
        ↗
      </div>
      <div className="page-shell final-cta__inner">
        <span className="final-cta__eyebrow" data-reveal>
          VAMOS CRIAR ALGO À ALTURA DA SUA MARCA?
        </span>
        <h2 data-reveal>
          SUA MARCA MERECE
          <br />
          IR <em>MAIS LONGE.</em>
        </h2>
        <div className="final-cta__bottom" data-reveal>
          <p>
            Vamos transformar suas ideias em uma presença digital que realmente represente o
            potencial do seu negócio?
          </p>
          <ActionLink href={contactUrl} external>
            QUERO FORTALECER MINHA MARCA
          </ActionLink>
        </div>
      </div>
    </section>
  );
}

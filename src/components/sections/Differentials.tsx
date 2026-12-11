import { SectionHeading } from "@/components/ui/section-heading";
import { differentials } from "@/config/site";
import { useSpotlightInteraction } from "@/hooks/use-interactions";

export function Differentials() {
  const onSpotlight = useSpotlightInteraction();
  return (
    <section className="differentials section-space spotlight-surface" onPointerMove={onSpotlight}>
      <div className="page-shell differentials__layout">
        <div className="differentials__intro">
          <SectionHeading
            number="04"
            eyebrow="NOSSO COMPROMISSO"
            title={
              <>
                DETALHES QUE FAZEM
                <br />A <em>DIFERENÇA.</em>
              </>
            }
          />
          <p data-reveal>
            Design não é só aparência. É a soma de escolhas que tornam uma marca mais clara,
            consistente e memorável.
          </p>
        </div>
        <div className="differentials__list">
          {differentials.map((item) => (
            <article key={item.number} data-reveal>
              <span>{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <i aria-hidden="true">↗</i>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

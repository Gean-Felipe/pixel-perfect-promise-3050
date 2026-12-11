import brandWallAsset from "@/assets/imperio-brand-wall.jpeg.asset.json";
import { SectionHeading } from "@/components/ui/section-heading";

export function Manifesto() {
  return (
    <section id="sobre" className="manifesto section-space">
      <div className="page-shell">
        <SectionHeading
          number="01"
          eyebrow="NOSSA ESSÊNCIA"
          title={
            <>
              CRIATIVIDADE QUE FAZ
              <br />
              SUA MARCA <em>AVANÇAR.</em>
            </>
          }
        />
        <div className="manifesto__composition">
          <figure className="manifesto__visual" data-mask-reveal>
            <img
              src={brandWallAsset.url}
              alt="Identidade Império Digital em letras metálicas prateadas e elementos dourados"
              loading="lazy"
              width="1265"
              height="1280"
            />
            <figcaption>
              <span>IDENTIDADE REAL</span>
              <span>IMPÉRIO DIGITAL®</span>
            </figcaption>
          </figure>
          <div className="manifesto__copy" data-reveal>
            <span className="manifesto__arrow" aria-hidden="true">
              ↗
            </span>
            <p>
              A Império Digital acredita que uma presença digital bem construída faz toda a
              diferença. Unimos criatividade, design e comunicação visual para ajudar negócios a se
              destacarem, fortalecerem sua identidade e criarem conexões com seus clientes.
            </p>
            <div className="manifesto__principle">
              <span>NOSSO PONTO DE PARTIDA</span>
              <strong>
                CRIAR COM INTENÇÃO.
                <br />
                COMUNICAR COM CLAREZA.
              </strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

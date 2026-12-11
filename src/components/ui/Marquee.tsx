const words = ["DESIGN", "CRIATIVIDADE", "IDENTIDADE VISUAL", "MARKETING DIGITAL", "CRESCIMENTO"];

export function Marquee() {
  return (
    <div
      className="marquee"
      aria-label="Design, criatividade, identidade visual, marketing digital e crescimento"
    >
      <div className="marquee__track" aria-hidden="true">
        {[0, 1].map((group) => (
          <div className="marquee__group" key={group}>
            {words.map((word) => (
              <span key={word}>
                {word}
                <i>↗</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

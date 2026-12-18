import { Play } from "lucide-react";

import type { PortfolioItem } from "@/config/site";
import { cn } from "@/lib/utils";

interface PortfolioArtworkProps {
  item: PortfolioItem;
  expanded?: boolean;
}

export function PortfolioArtwork({ item, expanded = false }: PortfolioArtworkProps) {
  if (!item.placeholder) {
    return (
      <div
        className={cn(
          "project-art",
          "project-art--real",
          `project-art--real-${item.orientation}`,
          expanded && "project-art--expanded",
        )}
      >
        <img
          className="project-art__image"
          src={item.image.src}
          alt={item.image.alt}
          width={item.image.width}
          height={item.image.height}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  return (
    <div
      className={cn("project-art", `project-art--${item.art}`, expanded && "project-art--expanded")}
    >
      <div className="project-art__noise" aria-hidden="true" />
      {item.art === "identity" && (
        <div className="project-art__identity" aria-hidden="true">
          <span>I</span>
          <span>D</span>
          <i>↗</i>
        </div>
      )}
      {item.art === "posts" && (
        <div className="project-art__posts" aria-hidden="true">
          <span>IDEIA</span>
          <span>FORMA</span>
          <span>VOZ</span>
        </div>
      )}
      {item.art === "banner" && (
        <div className="project-art__banner" aria-hidden="true">
          <span>COMUNICAR</span>
          <strong>É MOVER</strong>
          <i>↗</i>
        </div>
      )}
      {item.art === "video" && (
        <div className="project-art__video" aria-hidden="true">
          <span className="project-art__play">
            <Play fill="currentColor" />
          </span>
          <div>
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      )}
      <div className="project-art__label">
        <span>ESPAÇO PARA PROJETO REAL</span>
        <span>{item.category}</span>
      </div>
    </div>
  );
}

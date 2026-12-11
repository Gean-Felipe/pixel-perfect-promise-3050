import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { Differentials } from "@/components/sections/Differentials";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Instagram } from "@/components/sections/Instagram";
import { Manifesto } from "@/components/sections/Manifesto";
import { Portfolio } from "@/components/sections/Portfolio";
import { Services } from "@/components/sections/Services";
import { Marquee } from "@/components/ui/Marquee";
import { useSiteMotion } from "@/hooks/use-site-motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Império Digital | Design, Identidade Visual e Marketing" },
      {
        name: "description",
        content:
          "Design estratégico, identidade visual, conteúdo e marketing digital para empresas que querem se destacar. Conheça a Império Digital.",
      },
      { property: "og:title", content: "Império Digital | Ideias que movem marcas" },
      {
        property: "og:description",
        content:
          "Criatividade, design e comunicação visual para fortalecer a presença digital da sua empresa.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const pageRef = useRef<HTMLElement>(null);
  useSiteMotion(pageRef);

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <CustomCursor />
      <Header />
      <main ref={pageRef} id="conteudo">
        <Hero />
        <Manifesto />
        <Marquee />
        <Services />
        <Portfolio />
        <Differentials />
        <Instagram />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

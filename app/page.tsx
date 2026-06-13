"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (path: string) => `${assetBase}${path}`;

const ventures = [
  {
    label: "Clube de Benefícios",
    name: "Minha Corrida",
    logo: asset("/assets/logoMinhaCorrida.svg"),
    logoWidth: 260,
    logoHeight: 84,
  },
  {
    label: "Studio de Branding e Design",
    name: "Z3",
    logo: asset("/assets/logoZ3.png"),
    logoWidth: 265,
    logoHeight: 232,
    featured: true,
  },
  {
    label: "Escola de Inovação e Design",
    name: "Brandscan",
    logo: asset("/assets/logoBrandscan.svg"),
    logoWidth: 375,
    logoHeight: 105,
  },
];

const footerImages = Array.from({ length: 8 }, (_, index) => asset(`/assets/img_rodape_${index + 1}.jpg`));

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-hero]", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 84%" },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={mainRef}>
      <section className="hero" aria-label="Toketz">
        <video className="heroVideo" autoPlay muted loop playsInline poster={asset("/assets/banner.jpg")} aria-hidden="true">
          <source src={asset("/assets/tok-banner-video.mp4")} type="video/mp4" />
        </video>
        <div className="heroOverlay" />
        <Image src={asset("/assets/logoToketz.svg")} alt="Toketz" width={178} height={58} priority className="heroLogo" data-hero />
        <Image src={asset("/assets/simbolo toketz.svg")} alt="" width={190} height={150} priority className="heroSymbol" data-hero />
        <a href="#empresas" className="scrollCue" aria-label="Ver mais conteúdo">
          <span className="scrollMouse" aria-hidden="true">
            <span className="scrollWheel" />
          </span>
          <span className="scrollArrow" aria-hidden="true" />
        </a>
      </section>

      <section id="empresas" className="ventureStrip" aria-label="Empresas Toketz">
        {ventures.map((venture) => (
          <article className={`ventureCard ${venture.featured ? "ventureCardFeatured" : ""}`} key={venture.name} data-reveal>
            <p>{venture.label}</p>
            <Image
              src={venture.logo}
              alt={venture.name}
              width={venture.logoWidth}
              height={venture.logoHeight}
              className={`ventureLogo ventureLogo${venture.name.replace(/\s/g, "")}`}
            />
            <a href="#contato" className="smallButton">conheça!</a>
          </article>
        ))}
      </section>

      <section className="paperSection">
        <div className="copyBlock" data-reveal>
          <h1>Manifesto</h1>
          <p>
            Acreditamos que grandes transformações começam com uma ideia. Algumas ideias se tornam empresas. Outras se tornam movimentos, comunidades ou causas. Na Toketz, criamos, conectamos e desenvolvemos negócios que unem propósito, inovação e resultado. Não construímos apenas marcas. Construímos oportunidades, histórias e legados. Cada projeto representa uma nova possibilidade de transformar vidas. Cada empresa é uma plataforma para gerar impacto. Cada desafio é um convite para inovar. Porque acreditamos que empreender é uma forma de construir o futuro.
          </p>
        </div>

        <div className="copyBlock compact" data-reveal>
          <h2>Missão</h2>
          <p>
            Transformar ideias em negócios, marcas e iniciativas capazes de gerar impacto positivo, crescimento sustentável e valor duradouro para a sociedade.
          </p>
        </div>

        <div className="copyBlock compact" data-reveal>
          <h2>Visão</h2>
          <p>
            Ser reconhecida como uma plataforma de criação e desenvolvimento de negócios inovadores, conectando talentos, oportunidades e propósito para construir um futuro melhor.
          </p>
        </div>

        <section className="behind" data-reveal>
          <h2>Quem está por trás?</h2>
          <Image src={asset("/assets/foto_luiz.png")} alt="Luiz Carlos Santos" width={325} height={326} className="founderImage" />
          <div className="bio">
            <p>Designer formado pela UNESP, Luiz Carlos Santos atua há mais de 25 anos transformando ideias em marcas com propósito.</p>
            <p>Já liderou mais de 300 projetos de identidade visual, unindo estratégia, criatividade e inovação.</p>
            <p>Acredita que desenhar é sonhar, e que toda marca é a materialização de um sonho.</p>
          </div>
        </section>

        <section id="contato" className="contact" data-reveal>
          <h2>Bora tomar um cafezinho?</h2>
          <p>Preencha o formulário abaixo que em breve entraremos em contato.</p>
          <form className="contactForm">
            <input type="text" name="nome" placeholder="Nome" aria-label="Nome" />
            <input type="email" name="email" placeholder="Email" aria-label="Email" />
            <input type="tel" name="telefone" placeholder="Telefone" aria-label="Telefone" />
            <input type="text" name="empresa" placeholder="Empresa" aria-label="Empresa" />
            <input type="text" name="assunto" placeholder="Assunto" aria-label="Assunto" />
            <button type="submit">enviar! <ArrowUpRight size={18} /></button>
          </form>
        </section>

        <footer className="brandFooter" data-reveal>
          <Image src={asset("/assets/logoToketz.svg")} alt="Toketz" width={210} height={70} />
          <p>© Toketz Mkt Direto Ltda.</p>
        </footer>
      </section>

      <section className="imageLoop" aria-label="Galeria Toketz">
        <div className="loopTrack">
          {[...footerImages, ...footerImages].map((src, index) => (
            <div className="loopItem" key={`${src}-${index}`}>
              <Image src={src} alt="Projeto Toketz" width={705} height={353} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

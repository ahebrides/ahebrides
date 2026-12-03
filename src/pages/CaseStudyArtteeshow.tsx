import { Link, useNavigate } from "react-router-dom";
import { useFadeIn } from "@/hooks/useFadeIn";
import FooterSection from "@/components/FooterSection";
import SiteNav from "@/components/SiteNav";
import ContentsList from "@/components/the-index/ContentsList";
import { CASE_STUDY_001_CHAPTERS } from "@/data/siteNavigation";
import { useScrollToHash } from "@/hooks/useScrollToHash";

const CHAPTERS = CASE_STUDY_001_CHAPTERS.map((c, i) => ({ ...c, number: String(i + 1).padStart(2, "0") }));

import atsHero from "@/assets/ats-hero.jpg";
import atsRack from "@/assets/ats-rack.jpg";
import atsCastle from "@/assets/ats-castle.jpg";
import atsWhiteTee from "@/assets/ats-white-tee.jpg";
import atsRain from "@/assets/ats-rain.jpg";
import atsPack1 from "@/assets/ats-pack-1.jpg";
import atsPack2 from "@/assets/ats-pack-2.jpg";
import storefrontDesktop from "@/assets/services/storefront-product-desktop.jpg";
import storefrontMobile from "@/assets/services/storefront-product-mobile.jpg";
import { JustifiedRow } from "@/components/portfolio/FeatureLayout";

const CaseStudyArtteeshow = () => {
  const containerRef = useFadeIn();
  const navigate = useNavigate();

  useScrollToHash();

  const handleCTA = () => navigate({ pathname: "/", hash: "contact" });

  return (
    <div ref={containerRef} className="bg-background">

      {/* Back link */}
      <SiteNav />
      <div className="px-6 md:px-16 py-3 flex flex-wrap justify-between items-center gap-4 border-b border-border/40">
        <Link to="/portfolio" className="text-muted-foreground text-xs tracking-[0.25em] uppercase hover:text-foreground transition-colors">
          ← Portfolio
        </Link>
        <Link to="/case-study/de-tha-dol" className="text-muted-foreground text-xs tracking-[0.25em] uppercase hover:text-foreground transition-colors">
          Case Study 002: DÈ THA DOL? →
        </Link>
      </div>

      <main id="main" tabIndex={-1} className="focus:outline-none">
        <article>

      {/* HERO */}
      <section className="px-6 md:px-16 pt-12 pb-0">
        <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-6">
          Case Study 001
        </p>
        <h1 className="heading-display text-foreground text-5xl md:text-8xl lg:text-9xl leading-none mb-8">
          ARTTEESHOW.
        </h1>
        <p className="text-foreground/60 font-light text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
          Building original worlds through fashion, film and AI. From a remote Scottish island.
        </p>
        <div className="max-w-3xl mb-12"><ContentsList items={CHAPTERS} /></div>
      </section>

      {/* Hero image, full bleed */}
      <div className="w-full">
        <img
          src={atsHero}
          alt="ARTTEESHOW Heavy Duty campaign"
          className="w-full aspect-[16/9] object-cover object-center"
        />
      </div>

      {/* THE BRAND */}
      <div className="fade-in-section">
        <section id="the-brand" className="px-6 md:px-16 py-24 md:py-32">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="heading-display text-foreground text-3xl md:text-5xl mb-8">
                THE BRAND.
              </h2>
              <p className="text-foreground/70 font-light text-lg leading-relaxed mb-6">
                ARTTEESHOW. isn't a t-shirt shop.
              </p>
              <p className="text-foreground/70 font-light leading-relaxed mb-6">
                It's a story-first creative studio. One that happens to make clothing people can wear. Every collection begins with a question. Every design belongs to a world. Every campaign reveals another layer of that world.
              </p>
              <p className="text-foreground/70 font-light leading-relaxed">
                Built entirely solo, from the Outer Hebrides, using AI as the production engine. ARTTEESHOW. proves that the quality of the output has nothing to do with the size of the team or the budget behind it.
              </p>
            </div>
            <div className="border-l border-border pl-12">
              <p className="text-accent text-2xl md:text-3xl font-light italic leading-relaxed">
                "AI is the production method.<br />Storytelling is the product."
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* CREATIVE MANIFESTO */}
      <div className="fade-in-section">
        <section id="manifesto" className="bg-secondary px-6 md:px-16 py-24 md:py-32">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="heading-display text-foreground text-3xl md:text-5xl mb-12">
                CREATIVE<br />MANIFESTO.
              </h2>
              <div className="space-y-5 text-foreground/70 font-light leading-relaxed">
                <p>ARTTEESHOW. doesn't start with products. It starts with people.</p>
                <p>Every collection begins with a question.<br />Every design belongs to a world.<br />Every film reveals another part of that world.</p>
                <div className="border-l-2 border-accent pl-6 my-8 space-y-3">
                  <p>We believe ordinary people carry extraordinary weight.</p>
                  <p>We believe the smallest gestures often tell the biggest stories.</p>
                  <p>We believe clothing can become a symbol long before it becomes a product.</p>
                </div>
                <p className="text-foreground font-medium text-lg">
                  We don't make advertisements.<br />We make stories people can wear.
                </p>
              </div>
            </div>
            {/* Rain alley, cinematic */}
            <div>
              <img
                src={atsRain}
                alt="ARTTEESHOW. stories people can wear"
                className="w-full aspect-[3/4] object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </div>

      {/* THE WORK */}
      <div className="fade-in-section">
        <section id="the-work" className="px-6 md:px-16 py-24 md:py-32">
          <div className="max-w-6xl mx-auto">
            <h2 className="heading-display text-foreground text-3xl md:text-5xl mb-4">
              THE WORK.
            </h2>
            <p className="text-muted-foreground font-light mb-16 max-w-xl">
              Across collections, aesthetics and moods. A consistent world built with disciplined creative direction.
            </p>

            {/* Tees on rack, full width 16:9 */}
            <div className="mb-4">
              <img
                src={atsRack}
                alt="ARTTEESHOW. full collection on rack"
                className="w-full aspect-[16/9] object-cover object-center"
                loading="lazy"
              />
            </div>

            {/* Castle + White tee, side by side portrait */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <img
                src={atsCastle}
                alt="ARTTEESHOW. campaign shoot in Scotland"
                className="w-full aspect-[3/4] object-cover"
                loading="lazy"
              />
              <img
                src={atsWhiteTee}
                alt="ARTTEESHOW. brand identity"
                className="w-full aspect-[3/4] object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </div>

      {/* THE EXPERIENCE */}
      <div className="fade-in-section">
        <section id="the-experience" className="px-6 md:px-16 pb-24 md:pb-32">
          <div className="max-w-6xl mx-auto">
            <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">
              Packaging
            </p>
            <h2 className="heading-display text-foreground text-3xl md:text-5xl mb-4">
              THE EXPERIENCE.
            </h2>
            <p className="text-muted-foreground font-light mb-12 max-w-xl">
              Every order arrives as an object worth keeping. Custom label, hang tag, frosted bag. The unboxing is part of the story.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <img
                src={atsPack1}
                alt="ARTTEESHOW. packaging with hang tag"
                className="w-full aspect-[3/4] object-cover"
                loading="lazy"
              />
              <img
                src={atsPack2}
                alt="ARTTEESHOW. full packaging flat lay with custom card"
                className="w-full aspect-[3/4] object-cover"
                loading="lazy"
              />
            </div>

            {/* The store itself: the digital half of the experience. */}
            <div className="mt-16 md:mt-20">
              <p className="text-muted-foreground font-light mb-8 max-w-xl">
                Online, the same care runs through the Shopify store: editorial product pages that name the artist,
                state the edition and show the garment as it is.
              </p>
              <JustifiedRow
                media={[
                  {
                    src: storefrontDesktop,
                    alt: "The live ARTTEESHOW. store: AILLEURS. product page on desktop, with edition details, colour and size options and add to bag",
                    ratio: "16/10",
                  },
                  {
                    src: storefrontMobile,
                    alt: "The same AILLEURS. product page on mobile",
                    ratio: "780/1688",
                  },
                ]}
              />
              <p className="text-xs font-mono text-muted-foreground/70 mt-3">
                artteeshow.com, December 2026: a later release shown on the same store, desktop and mobile.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* BEYOND CLOTHING */}
      <div className="fade-in-section">
        <section id="beyond-clothing" className="bg-secondary px-6 md:px-16 py-24 md:py-32">
          <div className="max-w-6xl mx-auto">
            <h2 className="heading-display text-foreground text-3xl md:text-5xl mb-12">
              BEYOND<br />CLOTHING.
            </h2>
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <p className="text-foreground/70 font-light leading-relaxed mb-6">
                  ARTTEESHOW. is evolving into a story-first creative studio.
                </p>
                <p className="text-foreground/70 font-light leading-relaxed mb-6">
                  Artist collaborations remain at the heart of the brand, giving each collection its own visual language and mythology.
                </p>
                <p className="text-foreground/70 font-light leading-relaxed">
                  Alongside those collaborations, original films and series explore the same emotional themes through new characters and new worlds. Each project stands on its own. Together, they form the ARTTEESHOW. universe.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-px bg-border">
                {[
                  { label: "Artist Collaborations", desc: "Each collection rooted in a creative partnership. Every drop carries its own visual identity and mythology." },
                  { label: "Original Films & Series", desc: "Narrative work that expands the world beyond the clothing. New characters, new stories, same emotional core." },
                  { label: "The Universe", desc: "Every project is standalone. Every project is also part of something larger." },
                ].map((item) => (
                  <div key={item.label} className="bg-secondary p-8">
                    <p className="text-accent text-xs tracking-widest uppercase mb-3">{item.label}</p>
                    <p className="text-foreground/70 font-light leading-relaxed text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* THE PROOF */}
      <div className="fade-in-section">
        <section id="the-proof" className="px-6 md:px-16 py-24 md:py-32">
          <div className="max-w-6xl mx-auto">
            <h2 className="heading-display text-foreground text-3xl md:text-5xl mb-16">
              THE PROOF.
            </h2>
            <div className="grid md:grid-cols-3 gap-px bg-border">
              {[
                {
                  label: "Industry Recognition",
                  desc: "Featured on leading fashion-tech and streetwear industry platforms. No PR budget. No agency.",
                },
                {
                  label: "Partner Validation",
                  desc: "Campaign visuals reshared and endorsed by manufacturing and supply-chain partners as benchmark creative.",
                },
                {
                  label: "Brand Credibility",
                  desc: "A complete brand world across identity, e-commerce, campaigns and social. Perceived as traditional studio production.",
                },
              ].map((item) => (
                <div key={item.label} className="bg-background p-8 md:p-12">
                  <p className="text-accent text-xs tracking-widest uppercase mb-4">{item.label}</p>
                  <p className="text-foreground/70 font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* WHAT THIS MEANS FOR YOU */}
      <div className="fade-in-section">
        <section id="for-you" className="bg-secondary px-6 md:px-16 py-24 md:py-32">
          <div className="max-w-6xl mx-auto">
            <h2 className="heading-display text-foreground text-3xl md:text-5xl mb-8">
              WHAT THIS<br />MEANS FOR YOU.
            </h2>
            <p className="text-foreground/70 font-light text-lg leading-relaxed max-w-2xl mb-16">
              If we can build and run a complete premium brand world, solo, from a Scottish island, imagine what we can build for you with a real brief and a real budget.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Brand identity that looks and feels premium. Built in days, not months.",
                "Campaign visuals at editorial quality. At a fraction of the traditional cost.",
                "A cohesive visual world across every touchpoint. Website, social, print.",
                "A creative partner who understands both the craft and the technology.",
              ].map((benefit) => (
                <div key={benefit} className="flex gap-4 items-start">
                  <span className="text-accent mt-1 shrink-0">→</span>
                  <p className="text-foreground/70 font-light leading-relaxed">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* CTA */}
      <div className="fade-in-section">
        <section id="lets-build" data-index-avoid className="px-6 md:px-16 py-24 md:py-32 text-center">
          <h2 className="heading-display text-foreground text-4xl md:text-7xl mb-6">
            LET'S BUILD<br />SOMETHING.
          </h2>
          <p className="text-muted-foreground font-light mb-12 max-w-xl mx-auto">
            Ready to see what story-first creative direction can do for your brand?
          </p>
          <button
            onClick={handleCTA}
            className="bg-primary text-primary-foreground px-12 py-5 text-sm tracking-widest font-medium hover:bg-primary/90 transition-colors mb-8 block mx-auto"
          >
            START A PROJECT
          </button>
          <a
            href="mailto:laurent@ahebrides.co.uk"
            className="text-muted-foreground text-sm hover:text-foreground transition-colors"
          >
            laurent@ahebrides.co.uk
          </a>
        </section>
      </div>
        </article>
      </main>

      <FooterSection />
    </div>
  );
};

export default CaseStudyArtteeshow;

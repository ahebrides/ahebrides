import { Link } from "react-router-dom";
import { useFadeIn } from "@/hooks/useFadeIn";
import { useScrollToHash } from "@/hooks/useScrollToHash";
import SiteNav from "@/components/SiteNav";
import FooterSection from "@/components/FooterSection";
import TheIndex, { type IndexItem } from "@/components/the-index/TheIndex";
import ContentsList from "@/components/the-index/ContentsList";
import { EnquiryLink, PrimaryCta, SecondaryCta } from "@/components/EnquiryCta";
import { enquiryHref } from "@/data/portfolio";

import founderImg from "@/assets/founder.jpg";
import atsCastle from "@/assets/ats-castle.jpg";
import osakaBaroque from "@/assets/artteeshow-2.jpg";
import luskentyreImg from "@/assets/luskentyre.jpeg";

const ABOUT_CHAPTERS: IndexItem[] = [
  { id: "before-the-studio", number: "01", label: "Before the Studio" },
  { id: "making-things", number: "02", label: "A History of Making Things" },
  { id: "artteeshow", number: "03", label: "ARTTEESHOW." },
  { id: "the-studio", number: "04", label: "The Birth of A.HEBRIDES." },
  { id: "original-projects", number: "05", label: "Beyond Advertising" },
  { id: "outer-hebrides", number: "06", label: "The Outer Hebrides" },
  { id: "work-with-me", number: "07", label: "Work With Me" },
];

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">{children}</p>
);

const HOSPITALITY_LESSONS = [
  { title: "Reading people", body: "Knowing what a guest needs before they ask. The same instinct applies to a client brief." },
  { title: "Working under pressure", body: "A full service does not wait. Neither do launch dates." },
  { title: "Competing priorities", body: "Staff, suppliers, costs and guests, all at once. Every project has its own version." },
  { title: "Holding the standard", body: "Quality is decided in the details nobody notices until they are wrong." },
  { title: "Operational reality", body: "Margins, rotas and cash flow. I know what a business can actually absorb." },
  { title: "Experience over product", body: "People remember how something made them feel, not only what they bought." },
];

const CAPABILITIES = [
  {
    title: "Creative production",
    body: "Cinematic advertising, AI-assisted filmmaking, product films, editorial imagery and campaigns with a point of view.",
    interest: "film" as const,
  },
  {
    title: "Digital experiences",
    body: "Websites, Shopify stores and brand presentation, including smarter ways for customers to find the right product.",
    interest: "web" as const,
  },
  {
    title: "AI business solutions",
    body: "Practical, carefully scoped AI: assisted workflows, custom assistant prototypes and intelligent search, built around a real problem.",
    interest: "ai" as const,
  },
  {
    title: "Creative and AI consultancy",
    body: "An honest look at where emerging tools can support what your business is already trying to do, and where they cannot.",
    interest: "ai" as const,
  },
];

const About = () => {
  const containerRef = useFadeIn();
  useScrollToHash();

  return (
    <div ref={containerRef} className="bg-background text-foreground">
      <SiteNav />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        <article>
          {/* 00 · INTRODUCTION */}
          <section aria-labelledby="about-title" className="px-6 md:px-16 pt-12 md:pt-20 pb-24 md:pb-32">
            <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 md:gap-16 items-end">
              <div className="md:col-span-7">
                <Eyebrow>Founder / Creative Director / AI Filmmaker</Eyebrow>
                <h1 id="about-title" className="heading-display text-foreground text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-10">
                  A different kind of creative journey.
                </h1>
                <div className="space-y-6 text-foreground/80 font-light text-lg md:text-xl leading-relaxed max-w-2xl">
                  <p>
                    I'm Laurent, a French-born creative director, filmmaker and independent entrepreneur based in
                    Stornoway, in the Outer Hebrides of Scotland.
                  </p>
                  <p>
                    After twenty-five years in hospitality, I decided to build something of my own: a creative practice
                    where art, storytelling, technology and business could exist together. That practice is A.HEBRIDES.
                  </p>
                </div>
                <ContentsList items={ABOUT_CHAPTERS} />
              </div>
              <figure className="md:col-span-5">
                <img
                  src={founderImg}
                  alt="Laurent B., founder and creative director of A.HEBRIDES."
                  width={1440}
                  height={1531}
                  className="w-full h-auto"
                />
                <figcaption className="text-xs font-mono text-muted-foreground/70 mt-3">
                  Laurent B. · Founder, A.HEBRIDES. and ARTTEESHOW.
                </figcaption>
              </figure>
            </div>
          </section>

          <TheIndex title="About" items={ABOUT_CHAPTERS} variant="bar" />

          {/* 01 · BEFORE THE STUDIO */}
          <div className="fade-in-section">
            <section id="before-the-studio" className="bg-secondary px-6 md:px-16 py-24 md:py-32">
              <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16 items-start mb-16 md:mb-24">
                  <div>
                    <Eyebrow>01 · Before the Studio</Eyebrow>
                    <h2 className="heading-display text-foreground text-3xl md:text-5xl">
                      Twenty-five years on the other side of the counter.
                    </h2>
                  </div>
                  <div className="space-y-6 text-foreground/70 font-light text-lg leading-relaxed">
                    <p>
                      I spent around twenty-five years in hospitality, much of it in management. The job was making sure
                      other people's businesses ran well, on the busiest nights as much as the quiet ones. For the last
                      fifteen years or so, that work has been here in the United Kingdom.
                    </p>
                    <p>
                      That experience did not end when I started making films. It is the reason I approach creative and
                      technical work the way I do: starting with the people on the other end, and with what the business
                      behind the brief actually needs.
                    </p>
                  </div>
                </div>

                <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
                  {HOSPITALITY_LESSONS.map((item) => (
                    <li key={item.title} className="bg-secondary p-8">
                      <p className="text-accent text-xs tracking-widest uppercase mb-3">{item.title}</p>
                      <p className="text-foreground/70 font-light leading-relaxed text-sm">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* 02 · A HISTORY OF MAKING THINGS */}
          <div className="fade-in-section">
            <section id="making-things" className="px-6 md:px-16 py-24 md:py-32">
              <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 md:gap-16">
                <div className="md:col-span-5">
                  <Eyebrow>02 · A History of Making Things</Eyebrow>
                  <h2 className="heading-display text-foreground text-3xl md:text-5xl">
                    Curiosity came before the technology.
                  </h2>
                </div>
                <div className="md:col-span-7 space-y-8">
                  <p className="text-foreground/70 font-light text-lg leading-relaxed">
                    Long before generative AI, I was already making things on my own terms. Small, independent projects
                    built around an idea I wanted to share and an audience I wanted to reach.
                  </p>
                  <dl className="border-t border-border">
                    <div className="grid sm:grid-cols-3 gap-2 sm:gap-8 py-6 border-b border-border">
                      <dt className="heading-display text-foreground text-xl">DCMarvelFr</dt>
                      <dd className="sm:col-span-2 text-foreground/70 font-light leading-relaxed">
                        An early independent creative project.
                      </dd>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-2 sm:gap-8 py-6 border-b border-border">
                      <dt className="heading-display text-foreground text-xl">Brekky Backpack</dt>
                      <dd className="sm:col-span-2 text-foreground/70 font-light leading-relaxed">
                        A travel and backpacking project.
                      </dd>
                    </div>
                  </dl>
                  <p className="text-foreground/70 font-light leading-relaxed">
                    The tools have changed. The thread has not: independent creation, experimentation, and telling a story
                    visually.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* 03 · ARTTEESHOW. */}
          <div className="fade-in-section">
            <section id="artteeshow" className="bg-secondary px-6 md:px-16 py-24 md:py-32">
              <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16 items-start mb-16">
                  <div>
                    <Eyebrow>03 · ARTTEESHOW.</Eyebrow>
                    <h2 className="heading-display text-foreground text-3xl md:text-5xl mb-8">Art you can wear.</h2>
                    <div className="space-y-6 text-foreground/70 font-light leading-relaxed">
                      <p>
                        <a href="https://artteeshow.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground">
                          ARTTEESHOW.
                        </a>{" "}
                        is my own independent apparel brand. It is built around original artwork, collaborations with
                        artists, heavyweight garments and limited releases.
                      </p>
                      <p>
                        It is a real business, with real customers, stock and margins. It is also where I develop and test
                        new ideas before I offer them to anyone else: artist collaborations, brand development,
                        e-commerce, fashion editorial photography, campaign strategy, AI filmmaking, advertising and
                        community storytelling.
                      </p>
                      <p className="text-foreground/80">
                        To be clear: ARTTEESHOW. is my brand, not an external client. The work you see from it is work I
                        directed and produced for my own label.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-px bg-border border border-border">
                    {[
                      { label: "Case Study 001", title: "ARTTEESHOW.", to: "/case-study/artteeshow" },
                      { label: "Case Study 002", title: "Dè Tha Dol?", to: "/case-study/de-tha-dol" },
                      { label: "Portfolio", title: "Heavy Duty Remaster", to: "/portfolio#heavy-duty-remaster" },
                      { label: "Portfolio", title: "Ōsaka Six", to: "/portfolio#osaka-six" },
                      { label: "Portfolio", title: "AILLEURS. × Miloo", to: "/portfolio#ailleurs" },
                    ].map((item) => (
                      <Link key={item.to} to={item.to} className="group flex items-center justify-between gap-6 bg-secondary p-6 hover:bg-background transition-colors">
                        <span>
                          <span className="block text-muted-foreground text-xs tracking-[0.25em] uppercase mb-1">{item.label}</span>
                          <span className="block text-foreground font-medium">{item.title}</span>
                        </span>
                        <span aria-hidden="true" className="text-accent group-hover:translate-x-1 transition-transform">→</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 md:w-2/3 md:ml-auto">
                  <figure>
                    <img src={atsCastle} alt="ARTTEESHOW. Heavy Duty tee photographed at a Scottish castle" width={571} height={1024} loading="lazy" className="w-full h-auto" />
                    <figcaption className="text-xs font-mono text-muted-foreground/70 mt-2">Heavy Duty Remaster</figcaption>
                  </figure>
                  <figure>
                    <img src={osakaBaroque} alt="ARTTEESHOW. Ōsaka Six tee with collage artwork by Kazuhiro Miyagawa" width={1394} height={1732} loading="lazy" className="w-full aspect-[571/1024] object-cover" />
                    <figcaption className="text-xs font-mono text-muted-foreground/70 mt-2">Ōsaka Six · Artwork by Kazuhiro Miyagawa</figcaption>
                  </figure>
                </div>
              </div>
            </section>
          </div>

          {/* 04 · THE BIRTH OF A.HEBRIDES. */}
          <div className="fade-in-section">
            <section id="the-studio" className="px-6 md:px-16 py-24 md:py-32">
              <div className="max-w-6xl mx-auto">
                <div className="max-w-3xl mb-16">
                  <Eyebrow>04 · The Birth of A.HEBRIDES.</Eyebrow>
                  <h2 className="heading-display text-foreground text-3xl md:text-5xl mb-8">
                    From creative experiments to practical solutions.
                  </h2>
                  <div className="space-y-6 text-foreground/70 font-light text-lg leading-relaxed">
                    <p>
                      A.HEBRIDES. exists to take what I have learned building my own projects and apply it to other
                      people's businesses.
                    </p>
                    <p>
                      I choose the technology to fit the problem, never the other way round. Sometimes that means a film.
                      Sometimes a better website. Sometimes a small, well-scoped AI tool. Sometimes the honest answer is
                      that you do not need AI at all.
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-px bg-border">
                  {CAPABILITIES.map((item) => (
                    <div key={item.title} className="bg-background p-8 md:p-12 flex flex-col justify-between gap-8">
                      <div>
                        <h3 className="text-foreground text-xl md:text-2xl font-bold tracking-tight mb-4">{item.title}</h3>
                        <p className="text-muted-foreground font-light leading-relaxed">{item.body}</p>
                      </div>
                      <EnquiryLink interest={item.interest}>Discuss this →</EnquiryLink>
                    </div>
                  ))}
                </div>
                <p className="text-muted-foreground text-sm font-light mt-6 max-w-3xl">
                  AI services are offered as prototypes and scoped integrations. I'll always be clear about what has been
                  built before and what would be new for your project.
                </p>
              </div>
            </section>
          </div>

          {/* 05 · BEYOND ADVERTISING */}
          <div className="fade-in-section">
            <section id="original-projects" className="bg-secondary px-6 md:px-16 py-24 md:py-32">
              <div className="max-w-6xl mx-auto">
                <div className="max-w-3xl mb-16">
                  <Eyebrow>05 · Beyond Advertising</Eyebrow>
                  <h2 className="heading-display text-foreground text-3xl md:text-5xl mb-8">Stories worth telling.</h2>
                  <p className="text-foreground/70 font-light text-lg leading-relaxed">
                    Alongside client and brand work, I'm developing original cinematic projects. They are where I push
                    narrative, character and world-building furthest.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-px bg-border">
                  {[
                    {
                      title: "THE COUNTER.",
                      slug: "the-counter",
                      status: "Original series · In development",
                      body: "A character-driven drama drawn from my years in hospitality. People, pressure and the business of keeping it all together.",
                    },
                    {
                      title: "NPCs.",
                      slug: "npcs",
                      status: "Original mini-series · In production",
                      body: "A crime comedy inspired by open-world video games, set in the fictional coastal community of Key Lento.",
                    },
                  ].map((p) => (
                    <div key={p.slug} className="bg-secondary p-8 md:p-12">
                      <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 border border-border text-muted-foreground mb-6">
                        Status: {p.status}
                      </span>
                      <h3 className="heading-display text-foreground text-2xl md:text-3xl mb-4">
                        <span className={/[a-z]/.test(p.title) ? "as-written" : undefined}>{p.title}</span>
                      </h3>
                      <p className="text-foreground/70 font-light leading-relaxed mb-8">{p.body}</p>
                      <Link to={`/portfolio#${p.slug}`} className="text-accent text-sm tracking-widest uppercase hover:text-accent/80 transition-colors">
                        In the portfolio →
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* 06 · BASED HERE. WORKING EVERYWHERE. */}
          <div className="fade-in-section">
            <section id="outer-hebrides" aria-labelledby="based-here">
              <figure className="relative">
                <img src={luskentyreImg} alt="Luskentyre beach, Isle of Harris, Outer Hebrides" width={1024} height={571} loading="lazy" className="w-full aspect-[16/9] md:aspect-[21/9] object-cover" />
                <div className="absolute inset-0 bg-background/30" aria-hidden="true" />
              </figure>
              <div className="px-6 md:px-16 py-24 md:py-32">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
                  <div>
                    <Eyebrow>06 · The Outer Hebrides</Eyebrow>
                    <h2 id="based-here" className="heading-display text-foreground text-3xl md:text-5xl">
                      Based here.<br />Working everywhere.
                    </h2>
                  </div>
                  <div className="space-y-6 text-foreground/70 font-light text-lg leading-relaxed">
                    <p>
                      A.HEBRIDES. is an independent studio working from Stornoway, on the Isle of Lewis. The light, the
                      weather and the pace of island life shape the work. They do not limit where it goes.
                    </p>
                    <p>
                      Everything I do is digitally enabled, so I work with businesses and brands across the UK and
                      internationally. There is one studio, one person leading it, and no office in London or Paris
                      pretending otherwise.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* 07 · WORK WITH ME */}
          <div className="fade-in-section">
            <section id="work-with-me" data-index-avoid className="bg-secondary px-6 md:px-16 py-24 md:py-32 text-center">
              <Eyebrow>07 · Work With Me</Eyebrow>
              <h2 className="heading-display text-foreground text-4xl md:text-7xl mb-8">
                Let's build<br />something.
              </h2>
              <p className="text-foreground/70 font-light text-lg leading-relaxed max-w-2xl mx-auto mb-12">
                Whether you're building a brand, launching a product, developing a film or exploring how AI could improve
                the way your business works, I'd like to hear what you have in mind.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                <PrimaryCta to={enquiryHref("general")}>LET'S BUILD SOMETHING.</PrimaryCta>
                <SecondaryCta to="/portfolio">EXPLORE MY WORK.</SecondaryCta>
              </div>
              <a href="mailto:laurent@ahebrides.co.uk" className="text-muted-foreground text-sm hover:text-foreground transition-colors">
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

export default About;

import { Link } from "react-router-dom";
import atsWhiteTee from "@/assets/ats-white-tee.jpg";
import atsHero from "@/assets/ats-hero.jpg";
import storefront from "@/assets/services/storefront-product-desktop.jpg";
import storefrontSm from "@/assets/services/storefront-product-desktop-sm.jpg";
import { JustifiedRow } from "@/components/portfolio/FeatureLayout";

/** Case Study 001 covers the whole brand: identity, the live store and the creative output. */
const CASE_001_VISUALS = [
  {
    src: atsWhiteTee,
    alt: "White heavyweight ARTTEESHOW. logo tee photographed against frosted glass",
    ratio: "571/1024",
    caption: "The brand",
  },
  {
    src: storefront,
    srcSmall: storefrontSm,
    width: 1440,
    smallWidth: 800,
    alt: "The live ARTTEESHOW. Shopify store: AILLEURS. product page with edition details, options and add to bag",
    ratio: "16/10",
    caption: "The digital experience · artteeshow.com",
  },
  {
    src: atsHero,
    alt: "Model in a white Heavy Duty tee with a black heart print, leaning on a painted van lettered HEAVY DUTY",
    ratio: "16/9",
    caption: "The creative output · Heavy Duty Remaster",
  },
];
import dtdModel from "@/assets/dtd/model-tee.jpg";
import dtdHero from "@/assets/dtd/hero-poster.jpg";
import dtdFlatlay from "@/assets/dtd/product-flatlay.jpg";

const CaseStudiesSection = () => {
  return (
    <section id="work" className="bg-background px-6 md:px-16 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <h2 className="heading-display text-foreground text-3xl md:text-5xl mb-16 md:mb-24">
          THE WORK.
        </h2>

        {/* Case Study 001 */}
        <div className="mb-24">
          <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4">
            Case Study 001
          </p>
          <h3 className="text-foreground text-2xl md:text-4xl font-bold tracking-tight mb-6">
            ARTTEESHOW.
          </h3>
          <p className="text-foreground/70 font-light text-lg max-w-2xl mb-10 leading-relaxed">
            Building an independent artist-led streetwear brand from the Outer Hebrides. From visual identity and
            cinematic campaigns to a complete Shopify e-commerce experience, ARTTEESHOW. demonstrates how creative
            direction, technology and commerce can work together.
          </p>

          <div className="mb-8">
            <JustifiedRow media={CASE_001_VISUALS} />
          </div>

          <Link
            to="/case-study/artteeshow"
            aria-label="Read full case study 001: ARTTEESHOW."
            className="text-accent text-sm tracking-widest uppercase hover:text-accent/80 transition-colors"
          >
            Full case study →
          </Link>
        </div>

        {/* Case Study 002 */}
        <div className="border-t border-border pt-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <p className="text-muted-foreground text-sm tracking-widest uppercase">
              Case Study 002
            </p>
            <span className="text-xs font-mono text-accent">
              artteeshow.com/pages/de-tha-dol ↗
            </span>
          </div>
          <h3 className="text-foreground text-2xl md:text-4xl font-bold tracking-tight mb-6">
            DÈ THA DOL?
          </h3>
          <p className="text-foreground/70 font-light text-lg max-w-2xl mb-10 leading-relaxed">
            From a T-shirt to a conversation. Turning ARTTEESHOW.'s best-selling design into a participatory cultural campaign across fashion, code and film.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <img src={dtdModel} alt="Dè Tha Dol? model shot" className="w-full aspect-[3/4] object-cover" loading="lazy" />
            <img src={dtdHero} alt="Dè Tha Dol? campaign hero" className="w-full aspect-[3/4] object-cover" loading="lazy" />
            <img src={dtdFlatlay} alt="Dè Tha Dol? 260GSM remaster flatlay set in Harris" className="w-full aspect-[3/4] object-cover" loading="lazy" />
          </div>

          <Link
            to="/case-study/de-tha-dol"
            aria-label="Read full case study 002: Dè Tha Dol?"
            className="text-accent text-sm tracking-widest uppercase hover:text-accent/80 transition-colors"
          >
            Full case study →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;

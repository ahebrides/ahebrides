import founderImg from "@/assets/founder.jpg";
import { SecondaryCta } from "@/components/EnquiryCta";

const StudioSection = () => {
  return (
    <section id="studio" aria-labelledby="studio-title" className="bg-secondary px-6 md:px-16 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <h2 id="studio-title" className="heading-display text-foreground text-3xl md:text-5xl mb-16 md:mb-24">
          THE STUDIO.
        </h2>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <img
            src={founderImg}
            alt="Laurent B., Founder and Creative Director, A.HEBRIDES."
            loading="lazy"
            decoding="async"
            className="w-full aspect-square object-cover"
          />
          <div>
            <div className="text-foreground/70 text-lg md:text-xl font-light leading-relaxed space-y-6">
              <p className="text-foreground/90">
                I'm Laurent, a French-born creative director, filmmaker and independent entrepreneur based in the
                Outer Hebrides of Scotland.
              </p>
              <p>
                After 25 years in hospitality, I founded A.HEBRIDES. to bring together the things that have always
                interested me: art, storytelling, technology and business.
              </p>
              <p>
                That experience shapes how I approach every project: understanding people, working under pressure,
                holding a creative standard and recognising what a business actually needs.
              </p>
              <p>
                Today, my work spans AI-assisted filmmaking, creative campaigns, digital experiences and practical AI
                solutions.
              </p>
              <p className="text-foreground">
                Technology is the medium.<br />
                Believability is the craft.
              </p>
              <p className="text-accent">
                Geography used to be a cage.<br />
                Now it's the story.
              </p>
            </div>
            <div className="mt-12 border-t border-border pt-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
              <div>
                <p className="text-foreground font-bold text-lg">Laurent B.</p>
                <p className="text-muted-foreground text-sm tracking-wide">Founder & Creative Director, A.HEBRIDES.</p>
              </div>
              <SecondaryCta to="/about">MORE ABOUT THE STUDIO.</SecondaryCta>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioSection;

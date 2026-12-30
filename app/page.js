import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, FilmSlate, MagnifyingGlass, TextAa } from "@phosphor-icons/react/dist/ssr";
import { SampleReport, ContactForm } from "./interactive";

const checks = [
  { title: "Check the claim", icon: MagnifyingGlass, description: "Cross-check statistics, quotes and allegations against independent sources. Flag what needs context, attribution or more evidence." },
  { title: "Trace the footage", icon: FilmSlate, description: "Look for the original source and check date, location and context. Flag signs of editing or synthetic media and record what remains uncertain." },
  { title: "Review the framing", icon: TextAa, description: "Read the script, captions and thumbnails as your viewers will. Flag stereotypes, sweeping claims and edits that change what a guest meant." },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header wrap">
        <a className="wordmark" href="#" aria-label="Before Cut home"><i aria-hidden="true" />before cut<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#method">Our process</a>
          <a href="#report">Sample report</a>
        </nav>
        <a className="button small outline" href="#contact">Get in touch <ArrowUpRight size={15} /></a>
      </header>

      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="accent-dot" /> Pre-publication review for creators</p>
            <h1 id="hero-title">A second look<br /> <em>before you post.</em></h1>
            <p className="hero-description">We check the claims, clips and framing in your videos before they go live. You get a source-backed report with edits your team can use.</p>
            <div className="hero-actions">
              <a className="button primary" href="#contact">Discuss a review <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#report">See a sample report <ArrowDown size={16} /></a>
            </div>
            <p className="founders"><span className="founder-mark" aria-hidden="true"><Check size={13} weight="bold" /></span> An independent startup founded by IIT Bombay students</p>
          </div>
          <figure className="hero-figure">
            <div className="hero-photo">
              <Image src="/studio.webp" alt="A studio microphone above printed script pages" fill priority sizes="(max-width: 800px) 92vw, 530px" />
              <div className="photo-corner" aria-hidden="true" />
            </div>
            <figcaption className="annotation">
              <div className="annotation-meta"><span>00:42</span><span><i /> Needs context</span></div>
              <p>Restore the line before this quote. It makes clear the guest is describing one experience.</p>
            </figcaption>
          </figure>
        </section>

        <section className="stakes wrap" aria-labelledby="stakes-title">
          <p className="eyebrow"><span className="accent-dot" /> Why review before posting</p>
          <div>
            <h2 id="stakes-title">One clip can become the whole story.</h2>
            <p>A rough cut can make a personal experience sound like a claim about an entire community. An unverified allegation can put someone’s reputation at stake. By the time a correction goes up, a clip may already have travelled further than the episode.</p>
          </div>
        </section>

        <section id="method" className="method wrap" aria-labelledby="method-title">
          <p className="eyebrow"><span className="accent-dot" /> Our process</p>
          <h2 id="method-title">What we look for.</h2>
          <div className="checks">
            {checks.map(({ title, icon: Icon, description }) => (
              <article key={title}>
                <Icon size={27} weight="regular" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="report" className="report-section" aria-labelledby="report-title">
          <div className="report-layout wrap">
            <div className="report-intro">
              <p className="eyebrow"><span className="accent-dot" /> What you get</p>
              <h2 id="report-title">A report your editor <em>can act on.</em></h2>
              <p>Every finding shows where the issue appears, what we checked and what we’d change. Open a finding to see how it works.</p>
              <a className="text-link" href="#contact">Talk to the team <ArrowRight size={16} /></a>
            </div>
            <SampleReport />
          </div>
        </section>

        <section className="contact wrap" id="contact" aria-labelledby="contact-title">
          <div>
            <p className="eyebrow"><span className="accent-dot" /> Work with us</p>
            <h2 id="contact-title">Tell us what<br /> you’re working on.</h2>
            <p>Share a little about your channel and the kind of content you publish. We’ll explain how a review could fit your workflow.</p>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer wrap">
        <a className="wordmark" href="#" aria-label="Before Cut home"><i aria-hidden="true" />before cut<span>.</span></a>
        <a className="text-link" href="#contact">Contact <ArrowUpRight size={15} /></a>
      </footer>
    </>
  );
}

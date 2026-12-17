import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { ConnectionsSection } from "@/components/connections-section";
import { EcosystemSection } from "@/components/ecosystem-section";
import { Icon } from "@/components/icons";
import { IncubatorSection } from "@/components/incubator-section";
import { MacquarieSection } from "@/components/macquarie-section";
import { ProductDemo } from "@/components/product-demo";
import { RoadmapSection } from "@/components/roadmap-section";
import { TeamSection } from "@/components/team-section";
import { projectFacts } from "@/content/project-facts";
import { applicationsJsonLd, organisationJsonLd, websiteJsonLd } from "@/lib/metadata";

const faqs = [
  ["What is Syllabus Sync?", "Syllabus Sync is an independent student platform for academic planning. Its ecosystem includes the Sylla study experience and connects with the Campus Navigation mobile companion."],
  ["What is Sylla?", "Sylla is the AI-assisted study layer in the Syllabus Sync ecosystem. It has its own interface. Live AI is switched off, so chat gives labelled preview replies; summaries, explanations, flashcards, quizzes and study planning use prototype mock responses."],
  ["What is Campus Navigation?", "Campus Navigation is a dedicated iOS and Android app for finding locations and navigating campus. The mobile app accepts destination deep links; the handoff from Syllabus Sync still needs integration. Public download links are not yet confirmed."],
  ["Does it replace my university portal?", "No. It is designed as an organisational layer and does not replace official enrolment, learning, policy, assessment or emergency systems."],
  ["Which universities are supported?", "The current implementation is for Macquarie University. Expansion to other Sydney universities, and later across Australia, is a future direction, not a confirmed rollout."],
  ["Can I sign up?", "Not at the moment. New registrations are closed. A University review is in progress; it is not an approval or endorsement."],
  ["Is Syllabus Sync free?", "No pricing has been published. New registrations are closed."],
  ["Is the platform accessible?", "The information site targets WCAG 2.2 Level AA and includes keyboard, focus, reduced-motion, contrast and semantic support. It does not yet claim formal conformance."],
  ["Can universities work with Syllabus Sync?", "Yes, institutions can explore a pilot or collaboration conversation without any implication of an existing partnership or endorsement."],
  ["What is Astronomy Open Night?", "Astronomy Open Night 2026 is a separate event project developed by Leo Alavi and Mohammad Raouf Abedini for Astronomy Night – FSE Outreach Team. It is not a Syllabus Sync product. The published app provides the event programme, campus map, venue previews and an Astronomy Passport."],
] as const;

export default function Home() {
  return (
    <main id="main-content">
      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c") }} type="application/ld+json" />
      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationJsonLd).replace(/</g, "\\u003c") }} type="application/ld+json" />
      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(applicationsJsonLd).replace(/</g, "\\u003c") }} type="application/ld+json" />
      <section className="hero" id="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            {/*
              The symbol acts as a quiet brand anchor above the headline. The
              headline itself stays real text for search and assistive tech, and
              the logo is decorative here because the header link and the H1
              already name the product.
            */}
            <BrandLogo className="hero-brandmark" decorative height={52} priority variant="icon" />
            <h1>A clearer workspace<br />for university life.</h1>
            <p className="hero-lead">Syllabus Sync connects academic planning, AI-assisted study through Sylla and campus wayfinding through Campus Navigation, starting at Macquarie University.</p>
            <p>The team also developed Astronomy Open Night 2026 as a separate event project for Astronomy Night – FSE Outreach Team.</p>
            <div className="button-row">
              <a className="button" href={projectFacts.mainApplicationUrl}>Explore Syllabus Sync <Icon name="arrow" /></a>
              <a className="button button-secondary" href="#ecosystem">Products and projects <Icon name="arrow" /></a>
            </div>
            <div className="button-row">
              <a className="text-link" href="https://sylla.syllabus-sync.app">Open Sylla <Icon name="arrow" size={17} /></a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="sync-paths" aria-hidden="true"><span /><span /><span /></div>
            <ProductDemo view="today" />
            <div className="phone-demo" aria-hidden="true"><ProductDemo compact view="today" /></div>
          </div>
        </div>
      </section>

      <section className="problem-section" id="problem">
        <div className="container">
          <div className="section-heading centered"><h2>University life is spread across too many places.</h2><p>Assessment dates live inside unit outlines, classes sit in another timetable, and events arrive by email. Locations hide inside campus maps, and study help is a separate system again.</p></div>
          <div className="fragmentation">
            <div className="source-list">
              {["Unit outlines", "Learning system", "Calendar", "Email", "Campus map", "Study help"].map((item, index) => <span key={item}><i className={`source-dot source-${index}`} />{item}</span>)}
            </div>
            <div className="flow-lines" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
            <div className="fragment-demo"><ProductDemo view="overview" /></div>
          </div>
          <p className="problem-close">Syllabus Sync brings planning and study together, with a connected mobile companion for the campus journey.</p>
        </div>
      </section>

      <EcosystemSection />
      <ConnectionsSection />
      <MacquarieSection />
      <IncubatorSection />
      <RoadmapSection />
      <TeamSection />

      <section className="trust-section" id="trust">
        <div className="container trust-inner">
          <span className="trust-mark"><Icon name="shield" size={28} /></span>
          <h2>Student technology should earn trust.</h2>
          <p>Syllabus Sync is designed around privacy, security and responsible data handling. We minimise what we collect, protect what you send through this site, and build clear controls around personal information.</p>
          <p>We build accessibility and internationalisation into the platform from the start. Sylla&apos;s AI features can be wrong or incomplete, so treat its output as a study aid rather than a source of truth.</p>
          <nav aria-label="Trust information">
            <Link href="/security"><Icon name="shield" size={18} /> Security</Link>
            <Link href="/privacy"><Icon name="lock" size={18} /> Privacy</Link>
            <Link href="/accessibility"><Icon name="compass" size={18} /> Accessibility</Link>
            <Link href="/security#responsible-disclosure"><Icon name="event" size={18} /> Responsible disclosure</Link>
          </nav>
        </div>
      </section>

      <section className="origin-faq" id="faq">
        <div className="container origin-faq-grid">
          <div className="origin-copy"><h2>Built from the<br />student experience.</h2><p>Syllabus Sync began with a simple problem: students move between portals, PDFs, calendars, maps and study tools to manage one academic day.</p><strong>We are building a calmer experience with planning in Syllabus Sync, study support in Sylla and wayfinding in Campus Navigation.</strong><small>{projectFacts.independenceStatement}</small></div>
          <div className="faq"><h2>Questions, clearly answered.</h2>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="final-cta" id="contact-cta">
        <div className="cta-path cta-path-left" aria-hidden="true" /><div className="cta-path cta-path-right" aria-hidden="true" />
        <div className="container"><h2>Turn semester chaos into a clear plan.</h2><p>See what is happening and what matters, so you can plan the semester with less guesswork.</p><div className="button-row"><a className="button" href={projectFacts.mainApplicationUrl}>Open Syllabus Sync <Icon name="arrow" /></a><Link className="button button-on-dark" href="/contact">Contact the team <Icon name="arrow" /></Link></div></div>
      </section>
    </main>
  );
}

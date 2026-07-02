import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kathavachak — We Tell Stories. You Leave Legacy.",
  description:
    "Kathavachak is a premium storytelling and personal branding company. We help founders, creators, and professionals build a brand that earns trust and leaves a legacy.",
};

/* ── Section: Hero ──────────────────────────────────────────── */
function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-background py-24 md:py-36 px-6"
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[600px] w-[600px] rounded-full bg-primary/8 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center space-y-8">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-accent/60 px-4 py-1.5 text-sm text-accent-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Premium Storytelling & Personal Branding
        </div>

        {/* Headline — Jane Frediction */}
        <h1 className="font-display text-5xl md:text-7xl text-foreground leading-tight tracking-tight">
          We Tell Stories.{" "}
          <span className="text-primary">You Leave</span>{" "}
          Legacy.
        </h1>

        {/* Subheadline */}
        <p className="mx-auto max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
          Kathavachak transforms your experiences, expertise, and vision into
          compelling narratives that build trust, grow audiences, and create
          lasting impact.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            id="hero-cta-primary"
            href="/#start"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
          >
            Begin Your Journey
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link
            id="hero-cta-secondary"
            href="/#services"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-8 py-3.5 text-base font-medium text-foreground hover:bg-accent hover:border-primary/30 transition-all duration-200"
          >
            Explore Services
          </Link>
        </div>

        {/* Social proof */}
        <p className="text-sm text-muted-foreground">
          Trusted by founders, educators, and creators across India
        </p>
      </div>
    </section>
  );
}

/* ── Section: Values / About ────────────────────────────────── */
const values = [
  {
    icon: "✦",
    title: "Story-First",
    description:
      "Every strategy starts with your unique story. We dig deep to surface the narrative that makes you irreplaceable.",
  },
  {
    icon: "◈",
    title: "Premium Craft",
    description:
      "Each piece of content is crafted with intention — not templated, not generic. Your voice, amplified.",
  },
  {
    icon: "◎",
    title: "Lasting Legacy",
    description:
      "We build brands that outlive campaigns. Your audience should remember you years from now.",
  },
];

function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-secondary/30"
    >
      <div className="mx-auto max-w-6xl space-y-16">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-medium text-primary uppercase tracking-widest">
            About Kathavachak
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            Storytelling is not a strategy.{" "}
            <span className="text-muted-foreground">It is your identity.</span>
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Kathavachak was founded on a simple belief: the most powerful brands
            are built on authentic human stories. We work with founders,
            educators, speakers, and consultants to turn their lived experience
            into content that earns trust and commands attention.
          </p>
        </div>

        {/* Values grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-border/60 bg-background p-8 space-y-4 hover:border-primary/30 hover:shadow-sm transition-all duration-300"
            >
              <span className="text-2xl text-primary">{v.icon}</span>
              <h3 className="text-lg font-semibold text-foreground">{v.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Section: Services ──────────────────────────────────────── */
const services = [
  {
    title: "Founder Branding",
    description:
      "Build a personal brand that positions you as the obvious choice in your category. Strategy, voice, and consistent presence.",
    badge: "Most Popular",
  },
  {
    title: "LinkedIn Authority",
    description:
      "Turn LinkedIn into your highest-leverage distribution channel. Thought leadership posts, carousels, and newsletters.",
    badge: null,
  },
  {
    title: "Podcast Production",
    description:
      "From concept to published episode. Full-service podcast strategy, scripting, recording guidance, and distribution.",
    badge: null,
  },
  {
    title: "Speaking & Keynotes",
    description:
      "Craft narratives that captivate stages. Talk structures, speaker positioning, and signature story development.",
    badge: null,
  },
  {
    title: "Content Strategy",
    description:
      "A 90-day content roadmap built around your goals, audience, and unique story. No guesswork, just a clear path.",
    badge: null,
  },
  {
    title: "Reels & Short Video",
    description:
      "Bite-sized video scripts and hooks designed to stop the scroll and grow your audience on Instagram and YouTube.",
    badge: null,
  },
];

function ServicesSection() {
  return (
    <section id="services" className="py-24 px-6 bg-background">
      <div className="mx-auto max-w-6xl space-y-16">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-medium text-primary uppercase tracking-widest">
            What We Do
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            Services built for{" "}
            <span className="text-primary">modern storytellers</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="group relative rounded-2xl border border-border/60 bg-background p-7 space-y-3 hover:border-primary/40 hover:bg-accent/30 transition-all duration-300"
            >
              {s.badge && (
                <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  {s.badge}
                </span>
              )}
              <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
                {s.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Section: Process ───────────────────────────────────────── */
const steps = [
  {
    number: "01",
    title: "Onboarding",
    description:
      "You fill a detailed onboarding form. We study your story, goals, audience, and brand deeply.",
  },
  {
    number: "02",
    title: "Strategy Session",
    description:
      "A 60-minute deep-dive call to align on your narrative, content pillars, and 90-day roadmap.",
  },
  {
    number: "03",
    title: "Content Calendar",
    description:
      "We build a month-by-month content calendar — posts, reels, scripts, and carousels all planned.",
  },
  {
    number: "04",
    title: "Creation",
    description:
      "Our team writes, edits, and designs every piece. You review and approve before anything is published.",
  },
  {
    number: "05",
    title: "Publishing",
    description:
      "We handle scheduling and distribution across your chosen platforms. You show up consistently.",
  },
  {
    number: "06",
    title: "Review & Iterate",
    description:
      "Monthly performance reviews. We double down on what works and refine what doesn't.",
  },
];

function ProcessSection() {
  return (
    <section
      id="process"
      className="py-24 px-6 bg-accent/20"
    >
      <div className="mx-auto max-w-6xl space-y-16">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-medium text-primary uppercase tracking-widest">
            How It Works
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            From your first form to{" "}
            <span className="text-primary">your first post</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative rounded-2xl border border-border/60 bg-background p-7 space-y-4"
            >
              <span className="font-display text-4xl text-primary/20 select-none">
                {step.number}
              </span>
              <h3 className="text-base font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Section: Expectations ──────────────────────────────────── */
const expectations = [
  {
    title: "Communication",
    items: [
      "Primary communication via WhatsApp or email",
      "Response within 24 hours on weekdays",
      "Monthly video call included in all retainers",
      "Clear escalation path for urgent requests",
    ],
  },
  {
    title: "Feedback & Revisions",
    items: [
      "2 rounds of revisions included per deliverable",
      "Feedback must be provided within 48 hours",
      "Revision requests via shared comment doc",
      "Additional rounds available at fixed rate",
    ],
  },
  {
    title: "Timelines & Delivery",
    items: [
      "Content delivered 5 days before publish date",
      "Emergency turnaround available on request",
      "Monthly calendar shared by 1st of each month",
      "You approve before anything goes live",
    ],
  },
];

function ExpectationsSection() {
  return (
    <section id="expectations" className="py-24 px-6 bg-background">
      <div className="mx-auto max-w-6xl space-y-16">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-medium text-primary uppercase tracking-widest">
            Working Together
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            We believe in{" "}
            <span className="text-primary">radical transparency</span>
          </h2>
          <p className="text-base text-muted-foreground">
            No surprises. No vague timelines. Here is exactly what working with
            Kathavachak looks like.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {expectations.map((e) => (
            <div
              key={e.title}
              className="rounded-2xl border border-border/60 bg-secondary/20 p-7 space-y-5"
            >
              <h3 className="text-base font-semibold text-foreground">{e.title}</h3>
              <ul className="space-y-3">
                {e.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-0.5 h-4 w-4 rounded-full bg-primary/15 flex-shrink-0 flex items-center justify-center">
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden>
                        <path d="M1.5 4l1.8 1.8L6.5 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-primary" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Section: FAQ ───────────────────────────────────────────── */
const faqs = [
  {
    q: "Who is Kathavachak for?",
    a: "We work with founders, educators, speakers, consultants, coaches, and professionals who want to build a meaningful personal or business brand through storytelling.",
  },
  {
    q: "How long does it take to see results?",
    a: "Most clients see measurable growth in engagement within 30–60 days. Brand perception and inbound opportunities typically strengthen after 90 days of consistent presence.",
  },
  {
    q: "Do I need to be active on social media already?",
    a: "No. We have clients starting from zero. The onboarding process helps us understand exactly where you are and build from there.",
  },
  {
    q: "How involved do I need to be?",
    a: "We do the heavy lifting. You will need 2–3 hours per month for reviews and approvals, plus one strategy call. The rest is on us.",
  },
  {
    q: "Do you only work with Indian clients?",
    a: "No, we work with clients globally. Our primary expertise is the Indian market, but we have experience across Southeast Asia and the US diaspora.",
  },
  {
    q: "What platforms do you cover?",
    a: "LinkedIn, Instagram, YouTube Shorts, podcast platforms (Spotify, Apple Podcasts), and newsletters. We recommend starting with 1–2 platforms and expanding.",
  },
];

function FaqSection() {
  return (
    <section id="faq" className="py-24 px-6 bg-secondary/20">
      <div className="mx-auto max-w-3xl space-y-12">
        <div className="space-y-4 text-center">
          <p className="text-sm font-medium text-primary uppercase tracking-widest">
            FAQ
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            Questions? We have answers.
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-2xl border border-border/60 bg-background overflow-hidden"
            >
              <summary className="flex cursor-pointer select-none items-center justify-between p-6 text-sm font-medium text-foreground hover:text-primary transition-colors duration-200 list-none">
                {faq.q}
                <svg
                  className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden
                >
                  <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <div className="border-t border-border/60 px-6 pb-6 pt-4">
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Section: CTA ───────────────────────────────────────────── */
function CtaSection() {
  return (
    <section id="start" className="py-28 px-6 bg-background">
      <div className="mx-auto max-w-3xl text-center space-y-8">
        {/* Decorative line */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-border" />
          <span className="text-primary text-xl">✦</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <h2 className="font-display text-4xl md:text-6xl text-foreground">
          Ready to own{" "}
          <span className="text-primary">your story?</span>
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
          Your onboarding link has been shared with you. Click below to begin —
          it takes about 15 minutes and sets the foundation for everything we
          build together.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            id="cta-begin-onboarding"
            href="/onboarding"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-10 py-4 text-base font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
          >
            Begin Onboarding
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <p className="text-xs text-muted-foreground">
          Only proceed if you have received an onboarding link from the Kathavachak team.
        </p>
      </div>
    </section>
  );
}

/* ── Page ───────────────────────────────────────────────────── */
export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <ExpectationsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}

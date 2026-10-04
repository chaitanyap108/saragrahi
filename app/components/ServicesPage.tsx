"use client";
import Image from "next/image";
import Script from "next/script";
import { useTina } from "tinacms/dist/react";
import { useEffect, useState } from "react";
import type servicesContent from "@/content/services/services.json";
import BrushStrokeDivider from "./BrushStrokeDivider";

type ServicesPageProps = {
  data: { services: typeof servicesContent };
  query: string;
  variables: { relativePath: string };
};

function CompactAcuityEmbed({
  src,
  clipped = false,
}: {
  src: string;
  clipped?: boolean;
}) {
  if (clipped) {
    return (
      <div className="w-full relative h-[280px] max-h-[280px] overflow-y-auto overflow-x-hidden bg-card shadow-manuscript overscroll-contain">
          <iframe
            src={src || undefined}
            className="w-full block -mt-[140px]"
            height={500}
            frameBorder="0"
            allow="payment"
          />
        <Script
          src="https://embed.acuityscheduling.com/js/embed.js"
          strategy="afterInteractive"
        />
      </div>
    );
  }

  return (
    <div className="w-full max-h-[500px] h-[500px] overflow-y-auto bg-card shadow-manuscript">
      <iframe
        src={src || undefined}
        className="w-full"
        height="800"
        frameBorder="0"
        allow="payment"
      />
      <Script
        src="https://embed.acuityscheduling.com/js/embed.js"
        strategy="afterInteractive"
      />
    </div>
  );
}

// ─── Tag strip ────────────────────────────────────────────────────────────────
function TagStrip({ tags }: { tags: readonly string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="text-[11px] tracking-[0.15em] uppercase text-muted px-3 py-1.5 bg-surface/80"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

// ─── Services page ────────────────────────────────────────────────────────────
export default function ServicesPage(props: ServicesPageProps) {
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });

  const page = data.services;
  const palmistry = page.palmistry;
  const therapy = page.therapy;
  const mridanga = page.mridanga;
  const caitanya = page.caitanya;
  const sangasCta = page.sangasCta;
  const corporateEvents = page.corporateEvents;

  // Corporate inquiry form state
  const [corpName, setCorpName] = useState("");
  const [corpEmail, setCorpEmail] = useState("");
  const [corpCompany, setCorpCompany] = useState("");
  const [corpMessage, setCorpMessage] = useState("");
  const [corpStatus, setCorpStatus] = useState<"idle" | "submitting" | "submitted" | "error">("idle");
  const [corpError, setCorpError] = useState("");

  const palmistryLeft = palmistry?.leftParagraphs?.filter(Boolean) ?? [];
  const palmistryRight = palmistry?.rightParagraphs?.filter(Boolean) ?? [];
  const palmistryTags = (palmistry?.tags?.filter(Boolean) ?? []) as string[];

  const therapyLeft = therapy?.leftParagraphs?.filter(Boolean) ?? [];
  const therapyRight = therapy?.rightParagraphs?.filter(Boolean) ?? [];
  const therapyTags = (therapy?.tags?.filter(Boolean) ?? []) as string[];

  // Robust hash navigation with extended retry for Tina-rendered content
  const scrollToHash = () => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    if (!hash) return;
    const id = hash.replace("#", "");
    let attempts = 0;
    const maxAttempts = 25;
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (attempts < maxAttempts) {
        attempts++;
        setTimeout(tryScroll, 120);
      }
    };
    setTimeout(tryScroll, 120);
  };

  useEffect(() => {
    scrollToHash();
    const handleHashChange = () => scrollToHash();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <>
      {/* ── Page header ─────────────────────────────────────────────────── */}
      <section className="py-20 px-6 lg:px-10 text-center bg-background">
        <p className="label-inscription mb-4">{page.sectionLabel}</p>
        <h1 className="text-4xl md:text-5xl font-light text-foreground tracking-tight mb-6">
          {page.heading}
        </h1>
        <p className="text-lg text-muted leading-relaxed max-w-xl mx-auto">
          {page.description}
        </p>
      </section>

      <BrushStrokeDivider tone="accent" size="sm" surface="background" />

      {/* ══════════════════════════════════════════════════════════════════
          BLOCK 1 — Bhima-Karma · Palmistry
      ══════════════════════════════════════════════════════════════════ */}
      <section id="palmistry" className="pt-2 md:pt-3 pb-20 px-6 lg:px-10 bg-card scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <p className="text-xs tracking-[0.45em] uppercase text-accent mb-3 font-medium">
              {palmistry?.practitionerLabel}
            </p>
            <h2 className="text-3xl md:text-4xl font-light text-foreground tracking-wide mb-2">
              {palmistry?.name}
            </h2>
            <p className="text-base tracking-[0.2em] uppercase text-muted mb-6 font-medium">
              {palmistry?.subtitle}
            </p>
            <div className="divider-brush mb-8" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-muted font-light leading-relaxed text-base mb-8">
              <div className="space-y-4">
                {palmistryLeft.map((paragraph, index) => (
                  <p key={`palmistry-left-${index}`}>{paragraph}</p>
                ))}
              </div>
              <div className="space-y-4">
                {palmistryRight.map((paragraph, index) => (
                  <p key={`palmistry-right-${index}`}>{paragraph}</p>
                ))}
              </div>
            </div>

            <TagStrip tags={palmistryTags} />
            <div className="flex gap-4 mt-6">
              {(palmistry as any)?.singleImage && <Image src={(palmistry as any).singleImage} alt="Single reading" width={120} height={80} unoptimized={true} className="rounded shadow-sm object-cover" />}
              {(palmistry as any)?.couplesImage && <Image src={(palmistry as any).couplesImage} alt="Couples reading" width={120} height={80} unoptimized={true} className="rounded shadow-sm object-cover" />}
              {(palmistry as any)?.childrenImage && <Image src={(palmistry as any).childrenImage} alt="Childrens reading" width={120} height={80} unoptimized={true} className="rounded shadow-sm object-cover" />}
            </div>
          </div>

          <div id="palmistry-booking" className="bg-background p-8 shadow-manuscript scroll-mt-20">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div>
                <p className="text-xs tracking-[0.45em] uppercase text-accent mb-2 font-medium">
                  {palmistry?.bookingLabel}
                </p>
                <h3 className="text-2xl font-light text-foreground mb-1">
                  {palmistry?.bookingHeading}
                </h3>
                <p className="text-xs tracking-[0.2em] uppercase text-muted font-medium">
                  {palmistry?.bookingSubtitle}
                </p>
              </div>
              <span className="text-[11px] tracking-[0.2em] uppercase border border-accent/60 text-accent px-3 py-1.5 font-medium self-start whitespace-nowrap">
                {palmistry?.bookingBadge}
              </span>
            </div>

            <CompactAcuityEmbed
              clipped={palmistry?.acuityClipped ?? true}
              src={palmistry?.acuitySrc || ""}
            />
          </div>
        </div>
      </section>

      <BrushStrokeDivider tone="accent" size="md" surface="card" />

      {/* ══════════════════════════════════════════════════════════════════
          BLOCK 2 — Therapy & Next Steps
      ══════════════════════════════════════════════════════════════════ */}
      <section id="therapy" className="pt-2 md:pt-3 pb-20 px-6 lg:px-10 bg-card scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <p className="text-xs tracking-[0.45em] uppercase text-accent mb-3 font-medium">
              {therapy?.practitionerLabel}
            </p>
            <h2 className="text-3xl md:text-4xl font-light text-foreground tracking-wide mb-2">
              {therapy?.name}
            </h2>
            <p className="text-base tracking-[0.2em] uppercase text-muted mb-6 font-medium">
              {therapy?.subtitle}
            </p>
            <div className="divider-brush mb-8" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-muted font-light leading-relaxed text-base mb-8">
              <div className="space-y-4">
                {therapyLeft.map((paragraph, index) => (
                  <p key={`therapy-left-${index}`}>{paragraph}</p>
                ))}
              </div>
              <div className="space-y-4">
                {therapyRight.map((paragraph, index) => (
                  <p key={`therapy-right-${index}`}>{paragraph}</p>
                ))}
              </div>
            </div>

            <TagStrip tags={therapyTags} />
          </div>

          <div id="therapy-booking" className="bg-background p-8 shadow-manuscript scroll-mt-20">
            <p className="text-xs tracking-[0.35em] uppercase text-accent mb-2 font-medium">
              {therapy?.bookingLabel}
            </p>
            <h3 className="text-2xl font-light text-foreground mb-2">
              {therapy?.bookingHeading}
            </h3>
            <p className="text-base text-muted font-light leading-relaxed max-w-lg mb-8">
              {therapy?.bookingDescription}
            </p>
            <CompactAcuityEmbed
              clipped={therapy?.acuityClipped ?? true}
              src={therapy?.acuitySrc || ""}
            />
          </div>
        </div>
      </section>

      <BrushStrokeDivider tone="ink" size="md" mirrored surface="card" />

      {/* ══════════════════════════════════════════════════════════════════
          BLOCK 2b — Mediation and Life Consulting
      ══════════════════════════════════════════════════════════════════ */}
      <section id="mediation" className="pt-2 md:pt-3 pb-20 px-6 lg:px-10 bg-card scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <p className="text-xs tracking-[0.45em] uppercase text-accent mb-3 font-medium">
              Bhima-Karma
            </p>
            <h2 className="text-3xl md:text-4xl font-light text-foreground tracking-wide mb-2">
              Mediation and Life Consulting
            </h2>
            <p className="text-base tracking-[0.2em] uppercase text-muted mb-6 font-medium">
              Guidance for clarity and resolution
            </p>
            <div className="divider-brush mb-8" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-muted font-light leading-relaxed text-base mb-8">
              <div className="space-y-4">
                <p>
                  Placeholder blurb for Mediation and Life Consulting. This section
                  introduces the practice and how sessions can support conflict
                  resolution, decision-making, and personal direction.
                </p>
              </div>
              <div className="space-y-4">
                <p>
                  Additional placeholder copy describing the approach, who it is for,
                  and what clients can expect from a consultation.
                </p>
              </div>
            </div>

            <TagStrip tags={["Mediation", "Life Consulting", "Guidance"]} />
          </div>

          <div id="mediation-booking" className="bg-background p-8 shadow-manuscript scroll-mt-20">
            <p className="text-xs tracking-[0.35em] uppercase text-accent mb-2 font-medium">
              Book a Session
            </p>
            <h3 className="text-2xl font-light text-foreground mb-2">
              Schedule Mediation or Life Consulting
            </h3>
            <p className="text-base text-muted font-light leading-relaxed max-w-lg mb-8">
              Placeholder booking description. Select a time that works for you.
            </p>
            <CompactAcuityEmbed
              clipped={true}
              src=""
            />
          </div>
        </div>
      </section>

      <BrushStrokeDivider tone="accent" size="md" surface="card" />

      {/* ══════════════════════════════════════════════════════════════════
          BLOCK 3 — Mridanga
      ══════════════════════════════════════════════════════════════════ */}
      <section id="mridanga" className="pt-2 md:pt-3 pb-16 px-6 lg:px-10 bg-background scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card p-10 md:p-12 text-center shadow-manuscript">
            <p className="text-xs tracking-[0.45em] uppercase text-accent mb-3 font-medium">
              {mridanga?.practitionerLabel}
            </p>
            <h2 className="text-2xl md:text-3xl font-light text-foreground tracking-wide mb-4">
              {mridanga?.heading}
            </h2>
            <div className="divider-brush divider-brush-center mb-6" />
            <p className="text-base text-muted font-light leading-relaxed max-w-lg mx-auto mb-8">
              {mridanga?.description}
            </p>
            <a
              href={mridanga?.ctaHref || "https://mridanga.com"}
              {...(mridanga?.ctaExternal ?? true
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-block px-9 py-3.5 bg-accent text-on-dark text-xs tracking-[0.2em] uppercase hover:bg-accent-hover transition-colors duration-300"
            >
              {mridanga?.ctaLabel}
            </a>
          </div>
        </div>
      </section>

      <BrushStrokeDivider tone="accent" size="md" surface="background" />

      {/* ══════════════════════════════════════════════════════════════════
          BLOCK 4 — Caitanya Lila
      ══════════════════════════════════════════════════════════════════ */}
      <section id="caitanya" className="pt-2 md:pt-3 pb-20 px-6 lg:px-10 bg-card scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <p className="text-xs tracking-[0.45em] uppercase text-accent mb-3 font-medium">
              {caitanya?.practitionerLabel}
            </p>
            <h2 className="text-3xl md:text-4xl font-light text-foreground tracking-wide mb-2">
              {caitanya?.name}
            </h2>
            <div className="divider-brush mb-8" />
          </div>

          {/* Chaitanya Lila Services */}
          <div id="psychotherapy" className="scroll-mt-20 mb-12">
            <h3 className="text-2xl font-light text-foreground tracking-wide mb-2">
              {caitanya?.therapy?.title || "Therapy"}
            </h3>
            <p className="text-base text-muted font-light leading-relaxed max-w-lg mb-4">
              {caitanya?.therapy?.blurb || "Placeholder blurb for therapy."}
            </p>
            <div className="w-full h-[300px] bg-slate-100 border border-gray-200 flex items-center justify-center text-gray-400">
              {caitanya?.therapy?.acuityPlaceholder || "[Acuity Embed Placeholder]"}
            </div>
          </div>

          <div id="vedic-astrology" className="scroll-mt-20 mb-12">
            <h3 className="text-2xl font-light text-foreground tracking-wide mb-2">
              {caitanya?.vedicAstrology?.title || "Vedic Astrology"}
            </h3>
            <p className="text-base text-muted font-light leading-relaxed max-w-lg mb-4">
              {caitanya?.vedicAstrology?.blurb || "Placeholder blurb for Vedic Astrology."}
            </p>
            <div className="w-full h-[300px] bg-slate-100 border border-gray-200 flex items-center justify-center text-gray-400">
              {caitanya?.vedicAstrology?.acuityPlaceholder || "[Acuity Embed Placeholder]"}
            </div>
          </div>

          <div id="past-life-regressions" className="scroll-mt-20 mb-12">
            <h3 className="text-2xl font-light text-foreground tracking-wide mb-2">
              {caitanya?.pastLifeRegressions?.title || "Past Life Regressions"}
            </h3>
            <p className="text-base text-muted font-light leading-relaxed max-w-lg mb-4">
              {caitanya?.pastLifeRegressions?.blurb || "Placeholder blurb for Past Life Regressions."}
            </p>
            <div className="w-full h-[300px] bg-slate-100 border border-gray-200 flex items-center justify-center text-gray-400">
              {caitanya?.pastLifeRegressions?.acuityPlaceholder || "[Acuity Embed Placeholder]"}
            </div>
          </div>

          {/* Trikaya Psychology link card */}
          <div className="max-w-lg border border-input-border bg-card p-6 text-sm text-muted font-light leading-relaxed">
            {caitanya?.trikaya?.text || "For more information on Trikaya Psychology’s full services — "}
            <a
              href={caitanya?.trikaya?.url || "https://trikayapsychology.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              {caitanya?.trikaya?.linkLabel || "Visit website"}
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          BLOCK 5 — Corporate Events
      ══════════════════════════════════════════════════════════════════ */}
      <section id="corporate-events" className="pt-2 md:pt-3 pb-20 px-6 lg:px-10 bg-card scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-light text-foreground tracking-wide mb-4">
              {corporateEvents?.heading || 'Corporate Events'}
            </h2>
            <p className="text-base text-muted font-light leading-relaxed max-w-2xl mb-8">
              {corporateEvents?.description || 'We offer bespoke workshops, contemplative retreats, and tailored wellness experiences for corporate groups and organisations.'}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {((corporateEvents?.videos ?? []) as Array<{ title?: string; youtubeId?: string }>).map((video, index) => (
                <div key={index} className="aspect-video bg-surface shadow-manuscript overflow-hidden">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.youtubeId}`}
                    title={video.title}
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ))}
            </div>

            <div className="bg-background p-8 shadow-manuscript">
              <h3 className="text-2xl font-light text-foreground mb-6">
                {corporateEvents?.formHeading || 'Enquire About a Corporate Event'}
              </h3>

              {corpStatus === "submitted" ? (
                <p className="text-base text-foreground leading-relaxed font-light">
                  Thank you. We will be in touch soon.
                </p>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!corpName.trim() || !corpEmail.trim() || !corpCompany.trim() || !corpMessage.trim()) return;

                    setCorpStatus("submitting");
                    setCorpError("");

                    try {
                      const response = await fetch("https://formspree.io/f/xvkobnoo", {
                        method: "POST",
                        headers: {
                          "Content-Type": "application/json",
                          Accept: "application/json",
                        },
                        body: JSON.stringify({
                          form: "Corporate Events Inquiry",
                          name: corpName,
                          email: corpEmail,
                          company: corpCompany,
                          message: corpMessage,
                        }),
                      });

                      if (response.ok) {
                        setCorpStatus("submitted");
                      } else {
                        setCorpStatus("error");
                        setCorpError("Something went wrong. Please try again.");
                      }
                    } catch {
                      setCorpStatus("error");
                      setCorpError("Something went wrong. Please try again.");
                    }
                  }}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    placeholder="Name"
                    value={corpName}
                    onChange={(e) => setCorpName(e.target.value)}
                    className="w-full px-4 py-3 border border-input-border bg-card text-sm"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={corpEmail}
                    onChange={(e) => setCorpEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-input-border bg-card text-sm"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Company"
                    value={corpCompany}
                    onChange={(e) => setCorpCompany(e.target.value)}
                    className="w-full px-4 py-3 border border-input-border bg-card text-sm"
                    required
                  />
                  <textarea
                    placeholder="Enquiry details"
                    value={corpMessage}
                    onChange={(e) => setCorpMessage(e.target.value)}
                    className="w-full px-4 py-3 border border-input-border bg-card text-sm h-32"
                    required
                  />
                  <button
                    type="submit"
                    disabled={corpStatus === "submitting"}
                    className="px-9 py-3.5 bg-accent text-on-dark text-xs tracking-[0.2em] uppercase hover:bg-accent-hover transition-colors disabled:opacity-60"
                  >
                    {corpStatus === "submitting" ? "Sending..." : "Submit Enquiry"}
                  </button>
                  {corpStatus === "error" && (
                    <p className="text-sm text-red-600">{corpError}</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <BrushStrokeDivider tone="ink" size="lg" mirrored surface="card" />

      {/* ══════════════════════════════════════════════════════════════════
          Sangas & Community Events
      ══════════════════════════════════════════════════════════════════ */}
      <section id="sangas" className="pt-2 md:pt-3 pb-0 px-6 lg:px-10 bg-background scroll-mt-20">
        <div className="max-w-4xl mx-auto pb-12 md:pb-14">
          <div className="bg-card p-10 md:p-12 text-center shadow-manuscript">
            <p className="text-xs tracking-[0.45em] uppercase text-accent mb-3 font-medium">
              {sangasCta?.sectionLabel}
            </p>
            <h2 className="text-2xl md:text-3xl font-light text-foreground tracking-wide mb-4">
              {sangasCta?.heading}
            </h2>
            <div className="divider-brush divider-brush-center mb-6" />
            <p className="text-base text-muted font-light leading-relaxed max-w-lg mx-auto mb-8">
              {sangasCta?.description}
            </p>
            <a
              href={sangasCta?.ctaHref || "/sangas"}
              {...(sangasCta?.ctaExternal
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-block px-9 py-3.5 bg-accent text-on-dark text-xs tracking-[0.2em] uppercase hover:bg-accent-hover transition-colors duration-300"
            >
              {sangasCta?.ctaLabel}
            </a>
          </div>
        </div>
        <BrushStrokeDivider tone="ink" size="md" surface="background" />
      </section>
    </>
  );
}

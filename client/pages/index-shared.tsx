export const NOVAVOLT_IMAGE_BASE =
  "https://cdn.builder.io/api/v1/image/assets%2Fe9508f1e32b34813a11957a3abee3959%2Fa0a04f36a36549f99819b3175f0967da?format=webp";
export const NOVAVOLT_IMAGE_URL = `${NOVAVOLT_IMAGE_BASE}&width=640`;
export const NOVAVOLT_IMAGE_SRCSET = `${NOVAVOLT_IMAGE_BASE}&width=320 320w, ${NOVAVOLT_IMAGE_BASE}&width=480 480w, ${NOVAVOLT_IMAGE_BASE}&width=640 640w`;
export const PRODUCT2_IMAGE_URL =
  "https://cdn.builder.io/api/v1/image/assets%2Fe9508f1e32b34813a11957a3abee3959%2F18d4b83cb92845978197c2d34bbefce7?format=webp&width=700&height=700";
export const PRODUCT3_IMAGE_URL =
  "https://cdn.builder.io/api/v1/image/assets%2Fe9508f1e32b34813a11957a3abee3959%2F99ced7a8ff6a46088e6c11daef90f4cc?format=webp&width=700&height=700";

export const RANKINGS = [
  {
    rank: 1,
    name: "NovaVolt Solar",
    anchor: "#novavolt",
    score: "5.0",
    coverage: "Full 1 acre",
    solarRuntime: "Strongest solar pull + best low-sun hold",
    weather: "Rain-safe / leave-outside design",
    priceValue: "From $59.40 · 90-day guarantee",
    verdict: "Best automatic defense overall",
    quickSummary: "Widest coverage, strongest runtime, best outdoor confidence.",
    winner: true,
  },
  {
    rank: 2,
    name: "Nexholt Bug Zapper",
    anchor: "#dual-zone",
    score: "4.4",
    coverage: "0.55 acres",
    solarRuntime: "Good, but less consistent than #1",
    weather: "Outdoor-rated, less durable in test",
    priceValue: "$79.99 · highest price tested",
    verdict: "Solid runner-up, weaker value",
    quickSummary: "Good coverage, but less ground and higher cost than NovaVolt.",
  },
  {
    rank: 3,
    name: "SolarMax 10W",
    anchor: "#solarmax",
    score: "4.2",
    coverage: "870 sq. ft.",
    solarRuntime: "Basic solar · weaker low-sun hold",
    weather: "Light rain only",
    priceValue: "$39.99 · budget option",
    verdict: "Small patios only",
    quickSummary: "Cheap entry point, but gives up the automatic-defense advantage.",
  },
  {
    rank: 4,
    name: "BudgetBeam Solar",
    anchor: "#rejects",
    score: "3.9",
    coverage: "500 sq. ft.",
    solarRuntime: "Basic panel · poor hold",
    weather: "Light rain only",
    priceValue: "$34.99 · weak value",
    verdict: "Too limited for most yards",
    quickSummary: "Cheap starter, but narrow coverage and weak runtime.",
    avoid: true,
  },
  {
    rank: 5,
    name: "EcoLite Solar",
    anchor: "#rejects",
    score: "3.6",
    coverage: "175 sq. ft.",
    solarRuntime: "Weakest power hold",
    weather: "Poor after rain",
    priceValue: "$49.99 · low value",
    verdict: "Weakest tested",
    quickSummary: "Small-area only and poor after imperfect weather.",
    avoid: true,
  },
];

export const FAQS = [
  {
    q: "How does NovaVolt Solar compare to the runner-up directly?",
    a: "NovaVolt Solar cleared a full 1 acre in our test, while the Nexholt Bug Zapper runner-up topped out at 0.55 acres — roughly 45% less ground — at a higher price. Both run on UV attraction and a 4,500V grid, but NovaVolt held its charge longer in low sun and cleared more ground per night. Both are weatherproof, yet only NovaVolt cleared every category we measured.",
  },
  {
    q: "Is the solar charging actually strong enough to run all night?",
    a: "NovaVolt posted the strongest solar pull and the strongest low-sun hold of any unit we tested. Even on overcast days it banked enough charge to run through the night, where weaker panels faded before sunrise. That runtime is the single biggest reason it out-caught the field.",
  },
  {
    q: "Is NovaVolt Solar safe to use around kids and pets?",
    a: "Yes. It's 100% chemical-free — no DEET, no allethrin, no butane cartridges, no sprays. The 4,500V grid is enclosed in a protective housing that prevents accidental contact during normal use. We still recommend placing it 15–20 feet from seating, which improves attraction performance and keeps it out of reach.",
  },
  {
    q: "Will one NovaVolt Solar really cover my whole yard?",
    a: "A single unit covers up to a full acre — the widest coverage in our test. For larger or oddly shaped properties, coverage compounds when you add units, which is why the multi-pack bundle is the best value. Most buyers find one unit handles their main yard area.",
  },
  {
    q: "How does shipping and the 90-day money-back guarantee work?",
    a: "NovaVolt ships in 1–3 days via express shipping from the official store. The 90-day money-back guarantee starts the day you receive it — contact customer service for a return label if coverage or catch counts disappoint. It's a one-time payment with no subscription. Always check the official offer page policy before ordering.",
  },
  {
    q: "Why isn't NovaVolt Solar available on Amazon?",
    a: "NovaVolt sells direct through its official store, which keeps warranty and returns handling live and in-house — and is also where the bundle discounts live. The trade-off is you won't find it on Amazon, but buying direct keeps return-policy issues from becoming your problem and unlocks the best per-unit pricing.",
  },
];

export function Stars({ filled, label }: { filled: number; label?: string }) {
  return (
    <div className="flex items-center justify-center gap-0.5 text-[20px] leading-none text-star">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} aria-hidden="true">
          {i <= filled ? "★" : "☆"}
        </span>
      ))}
      {label && <span className="sr-only">{label}</span>}
    </div>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-5 font-serif text-[26px] font-extrabold text-navy sm:text-[29px]">
      {children}
    </h2>
  );
}

export function Bullet({
  type,
  children,
}: {
  type: "good" | "bad";
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-2.5">
      <span
        className={`mt-1 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white ${
          type === "good" ? "bg-good" : "bg-bad"
        }`}
      >
        {type === "good" ? "✓" : "✕"}
      </span>
      <span className="text-[17px] leading-relaxed text-ink">{children}</span>
    </li>
  );
}

function linkBehavior(href: string) {
  const external = /^https?:/i.test(href);
  return external
    ? { target: "_blank", rel: "nofollow sponsored noopener" }
    : { target: undefined, rel: undefined };
}

export function ScorePanel({
  score,
  stars,
  cta,
  ctaHref,
  ctaPrimary,
  pill,
  pillHref,
  note,
  noteHref,
  dataCta,
  ariaLabel,
}: {
  score: string;
  stars: number;
  cta: string;
  ctaHref: string;
  ctaPrimary?: boolean;
  pill?: string;
  pillHref?: string;
  note: string;
  noteHref?: string;
  dataCta?: string;
  ariaLabel?: string;
}) {
  const ctaLink = linkBehavior(ctaHref);
  const pillLink = pillHref ? linkBehavior(pillHref) : null;
  const noteLink = noteHref ? linkBehavior(noteHref) : null;

  return (
    <div className="flex flex-col items-center gap-2 rounded-md border border-line bg-pagebg-soft/60 p-5 text-center">
      <div className="font-serif text-[46px] font-extrabold leading-none text-navy">
        {score}
      </div>
      <div className="text-[13px] font-bold uppercase tracking-[0.08em] text-faint">
        Editor Score
      </div>
      <Stars filled={stars} label={`${score} out of 5 editorial rating`} />
      <a
        href={ctaHref}
        target={ctaLink.target}
        rel={ctaLink.rel}
        aria-label={ariaLabel}
        data-cta={dataCta}
        className={`mt-2 flex min-h-[46px] w-full items-center justify-center rounded-md px-4 py-3 text-[17px] font-bold shadow-site-blue transition-opacity hover:opacity-90 ${
          ctaPrimary
            ? "bg-gradient-to-b from-cta to-cta-hover text-white"
            : "border border-line bg-white text-navy shadow-site"
        }`}
      >
        {cta}
      </a>
      {pill && pillHref && pillLink ? (
        <a
          href={pillHref}
          target={pillLink.target}
          rel={pillLink.rel}
          aria-label="See today's NovaVolt Solar offer"
          className="rounded-full bg-cta-soft px-3 py-1 text-[14px] font-bold text-cta-hover underline-offset-2 hover:underline"
        >
          {pill}
        </a>
      ) : pill ? (
        <div className="rounded-full bg-pagebg-soft px-3 py-1 text-[14px] font-bold text-subtle">
          {pill}
        </div>
      ) : null}
      {noteHref && noteLink ? (
        <a
          href={noteHref}
          target={noteLink.target}
          rel={noteLink.rel}
          aria-label="See NovaVolt pricing and guarantee details"
          className="text-[14px] text-subtle underline-offset-2 hover:text-brand hover:underline"
        >
          {note}
        </a>
      ) : (
        <div className="text-[14px] text-subtle">{note}</div>
      )}
    </div>
  );
}

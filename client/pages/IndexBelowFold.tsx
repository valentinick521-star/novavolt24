import { OFFER_URL } from "@/components/SiteLayout";
import {
  Bullet,
  FAQS,
  NOVAVOLT_IMAGE_SRCSET,
  NOVAVOLT_IMAGE_URL,
  PRODUCT2_IMAGE_URL,
  PRODUCT3_IMAGE_URL,
  RANKINGS,
  ScorePanel,
  SectionTitle,
} from "./index-shared";

const offerLinkProps = {
  href: OFFER_URL,
  target: "_blank",
  rel: "nofollow sponsored noopener",
};

function QuickComparison() {
  return (
    <div
      className="rounded-md border border-line bg-white p-4 shadow-site-md sm:p-5"
      data-section="quick-comparison"
    >
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-brand">
            At-a-glance results
          </div>
          <h3 className="font-serif text-[23px] font-extrabold leading-tight text-navy">
            The fastest way to see why #1 won
          </h3>
        </div>
        <div className="text-[15px] font-semibold text-subtle">
          Tap paths now point back to the winning offer instead of leaking away.
        </div>
      </div>

      <div className="space-y-3 lg:hidden">
        {RANKINGS.map((item) => (
          <div
            key={item.rank}
            className={`rounded-md border p-4 ${
              item.winner
                ? "border-brand bg-brand-soft"
                : "border-line bg-pagebg-soft/60"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[13px] font-bold uppercase tracking-[0.08em] text-faint">
                  #{item.rank} · Score {item.score}
                </div>
                <a
                  href={item.winner ? OFFER_URL : item.anchor}
                  target={item.winner ? "_blank" : undefined}
                  rel={item.winner ? "nofollow sponsored noopener" : undefined}
                  aria-label={
                    item.winner
                      ? "See today's NovaVolt Solar offer"
                      : `View details for ${item.name}`
                  }
                  className="mt-1 inline-block font-serif text-[21px] font-extrabold text-navy underline-offset-4 hover:text-brand hover:underline"
                >
                  {item.name}
                </a>
              </div>
              {item.winner ? (
                <span className="shrink-0 rounded-full bg-cta-soft px-2.5 py-1 text-[12px] font-extrabold uppercase tracking-[0.04em] text-cta-hover">
                  Winner
                </span>
              ) : null}
            </div>
            <div className="mt-3 grid gap-2 text-[15px] leading-snug text-ink">
              <div>
                <strong className="text-navy">Coverage:</strong> {item.coverage}
              </div>
              <div>
                <strong className="text-navy">Solar/runtime:</strong>{" "}
                {item.solarRuntime}
              </div>
              <div>
                <strong className="text-navy">Weather:</strong> {item.weather}
              </div>
              <div>
                <strong className="text-navy">Value:</strong> {item.priceValue}
              </div>
              <div>
                <strong className="text-navy">Verdict:</strong> {item.verdict}
              </div>
            </div>
            {item.winner ? (
              <a
                {...offerLinkProps}
                aria-label="See today's NovaVolt Solar offer"
                className="mt-3 flex min-h-[46px] items-center justify-center rounded-md bg-gradient-to-b from-cta to-cta-hover px-4 py-3 text-[16px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
              >
                See Today&apos;s Offer →
              </a>
            ) : (
              <a
                href="#novavolt"
                className="mt-3 flex min-h-[44px] items-center justify-center rounded-md border border-line bg-white px-4 py-2.5 text-[15px] font-bold text-navy shadow-site hover:border-brand hover:text-brand"
              >
                Compare against #1
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-md border border-line lg:block">
        <table className="w-full border-collapse text-left text-[14.5px] leading-snug">
          <thead className="bg-pagebg-soft text-[12px] uppercase tracking-[0.08em] text-faint">
            <tr>
              <th className="p-3 font-extrabold">Rank</th>
              <th className="p-3 font-extrabold">Product</th>
              <th className="p-3 font-extrabold">Coverage</th>
              <th className="p-3 font-extrabold">Solar/runtime confidence</th>
              <th className="p-3 font-extrabold">Weather</th>
              <th className="p-3 font-extrabold">Price/value</th>
              <th className="p-3 font-extrabold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-light bg-white">
            {RANKINGS.map((item) => (
              <tr key={item.rank} className={item.winner ? "bg-brand-soft/70" : ""}>
                <td className="p-3 font-extrabold text-navy">#{item.rank}</td>
                <td className="p-3">
                  <a
                    href={item.winner ? OFFER_URL : item.anchor}
                    target={item.winner ? "_blank" : undefined}
                    rel={item.winner ? "nofollow sponsored noopener" : undefined}
                    aria-label={
                      item.winner
                        ? "See today's NovaVolt Solar offer"
                        : `View details for ${item.name}`
                    }
                    className="font-bold text-navy underline-offset-2 hover:text-brand hover:underline"
                  >
                    {item.name}
                  </a>
                  <div className="mt-0.5 text-[13.5px] text-subtle">
                    {item.verdict}
                  </div>
                </td>
                <td className="p-3 text-ink">{item.coverage}</td>
                <td className="p-3 text-ink">{item.solarRuntime}</td>
                <td className="p-3 text-ink">{item.weather}</td>
                <td className="p-3 text-ink">{item.priceValue}</td>
                <td className="p-3">
                  {item.winner ? (
                    <a
                      {...offerLinkProps}
                      aria-label="See today's NovaVolt Solar offer"
                      className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-gradient-to-b from-cta to-cta-hover px-3 py-2 text-[14.5px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
                    >
                      See Offer →
                    </a>
                  ) : (
                    <a
                      href="#novavolt"
                      className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-line bg-white px-3 py-2 text-[14.5px] font-bold text-navy hover:border-brand hover:text-brand"
                    >
                      Compare vs #1
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function IndexBelowFold() {
  return (
    <>
      {/* FULL COMPARISON */}
      <section className="mx-auto mt-10 max-w-site px-5 sm:mt-14 sm:px-7" id="comparison">
        <span className="block scroll-mt-20" id="full-comparison" aria-hidden="true" />
        <SectionTitle>Full Comparison</SectionTitle>
        <QuickComparison />

        <div className="mt-5 rounded-md border border-cta/20 bg-white p-4 text-center shadow-site">
          <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-brand">
            Current #1 pick
          </div>
          <p className="mx-auto mt-1 max-w-2xl text-[17px] leading-relaxed text-ink">
            NovaVolt was the only unit that paired full-acre coverage with the
            strongest solar/runtime performance, weather confidence, and a
            90-day money-back guarantee.
          </p>
          <a
            {...offerLinkProps}
            aria-label="See today's NovaVolt Solar offer"
            className="mt-3 inline-flex min-h-[46px] items-center justify-center rounded-md bg-gradient-to-b from-cta to-cta-hover px-6 py-3 text-[17px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
          >
            See Today&apos;s NovaVolt Offer →
          </a>
        </div>

        <div className="mt-7 space-y-7">
          {/* WINNER CARD */}
          <article
            id="novavolt"
            className="scroll-mt-20 overflow-hidden rounded-md border-2 border-brand bg-white shadow-site-md before:block before:h-1 before:bg-gradient-to-r before:from-brand before:to-navy before:content-['']"
            data-section="novavolt-card"
          >
            <div className="grid gap-6 p-6 lg:grid-cols-[205px_minmax(0,1fr)_220px]">
              <div>
                <a
                  {...offerLinkProps}
                  aria-label="See today's NovaVolt Solar offer"
                  className="inline-block rounded-full bg-gradient-to-r from-brand to-navy px-3 py-1 text-[14px] font-bold text-white transition-opacity hover:opacity-90"
                >
                  #1 Best Overall
                </a>
                <a
                  {...offerLinkProps}
                  aria-label="See today's NovaVolt Solar offer"
                  className="mt-2 block font-serif text-[22px] font-extrabold text-navy underline-offset-4 hover:text-brand hover:underline"
                >
                  NovaVolt Solar
                </a>
                <a
                  {...offerLinkProps}
                  aria-label="See today's NovaVolt Solar offer"
                  className="mt-3 block rounded-md border border-line bg-white p-2 shadow-site transition-opacity hover:opacity-90"
                >
                  <img
                    src={NOVAVOLT_IMAGE_URL}
                    srcSet={NOVAVOLT_IMAGE_SRCSET}
                    sizes="(min-width: 1024px) 205px, 100vw"
                    alt="NovaVolt Solar bug zapper in use outdoors"
                    loading="lazy"
                    decoding="async"
                    className="h-48 w-full object-contain sm:h-44"
                  />
                </a>
                <div className="mt-3 rounded-md bg-brand-soft px-3 py-2 text-[14px] font-bold text-brand">
                  Proof snapshot: full-acre coverage · 365nm UV · 4,500V grid
                </div>
              </div>

              <div className="order-2 lg:order-3">
                <ScorePanel
                  score="5.0"
                  stars={5}
                  cta="See Today's Offer →"
                  ctaHref={OFFER_URL}
                  ctaPrimary
                  pill="Up to 70% Off · Bundle Deal"
                  pillHref={OFFER_URL}
                  note="90-day money-back · 1-acre coverage"
                  noteHref={OFFER_URL}
                  dataCta="novavolt-card-offer"
                  ariaLabel="See today's NovaVolt Solar offer"
                />
              </div>

              <div className="order-3 lg:order-2">
                <p className="text-[17px] font-semibold leading-relaxed text-ink">
                  Best for: Anyone who wants fewer mosquitoes around their outdoor
                  spaces without constantly spraying, lighting, plugging in, or
                  recharging something.
                </p>
                <ul className="mt-4 space-y-2.5">
                  <Bullet type="good">
                    <strong>Strongest solar performance we tested</strong> — the
                    foundation of automatic defense.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Best low-sun hold we tested</strong> — works even when
                    the weather isn&apos;t perfect.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Rated for up to 1 acre of coverage</strong> — the
                    widest defense zone we reviewed.
                  </Bullet>
                  <Bullet type="good">
                    <strong>365nm UV attraction + 4,500V grid</strong> — strongest
                    bug draw in our comparison.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Fully weatherproof design</strong> — built to stay
                    outside, not in storage.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Best value at $59.40+</strong> — backed by a 90-day
                    money-back guarantee.
                  </Bullet>
                  <Bullet type="bad">
                    The lowest price requires the multi-pack bundle.
                  </Bullet>
                </ul>
                <p className="mt-4 rounded-md bg-brand-soft px-4 py-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">Bottom line:</strong> Most mosquito
                  solutions require constant effort. NovaVolt stood out because it
                  delivered the most reliable automatic defense in our testing,
                  continuing to charge and hold power when many competing solar
                  zappers struggled.
                </p>
              </div>
            </div>
          </article>

          {/* CARD 2 */}
          <article
            id="dual-zone"
            className="scroll-mt-20 overflow-hidden rounded-md border border-line bg-white shadow-site"
          >
            <div className="grid gap-6 p-6 lg:grid-cols-[205px_minmax(0,1fr)_220px]">
              <div>
                <div className="inline-block rounded-full bg-pagebg-soft px-3 py-1 text-[14px] font-bold text-subtle">
                  #2 Runner-Up
                </div>
                <h3 className="mt-2 font-serif text-[22px] font-extrabold text-navy">
                  Nexholt Bug Zapper
                </h3>
                <img
                  src={PRODUCT2_IMAGE_URL}
                  alt="Nexholt Bug Zapper"
                  loading="lazy"
                  decoding="async"
                  className="mt-3 h-44 w-full rounded-md border border-line object-contain shadow-site"
                />
              </div>
              <div>
                <p className="text-[17px] font-semibold text-ink">
                  Best for: Anyone with a mid-size outdoor space who wants solid
                  automatic solar defense, but does not need the widest coverage
                  or best overall value.
                </p>
                <ul className="mt-4 space-y-2.5">
                  <Bullet type="good">
                    <strong>Strong solar performance</strong> — but not as
                    consistent as NovaVolt.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Good low-sun hold</strong> — worked better than budget
                    units, but still trailed #1.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Rated for 0.55 acres of coverage</strong> — the
                    second-widest defense zone we reviewed.
                  </Bullet>
                  <Bullet type="good">
                    <strong>365–395nm UV attraction + 4,500V grid</strong> — strong
                    bug draw.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>45% less coverage than #1</strong> — less defense area
                    per unit.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>Highest price at $79.99</strong> — harder to justify
                    against NovaVolt’s value.
                  </Bullet>
                </ul>
                <div className="mt-4 rounded-md border-l-[3px] border-brand bg-pagebg-soft px-4 py-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">Bottom line:</strong> Nexholt was
                  the strongest alternative we tested, but it fell behind
                  NovaVolt on solar consistency, coverage, weather confidence,
                  and price.
                </div>
              </div>
              <ScorePanel
                score="4.4"
                stars={4}
                cta="See why #1 ranked higher"
                ctaHref="#novavolt"
                note="$79.99 · 0.55-acre coverage"
              />
            </div>
          </article>

          {/* CARD 3 */}
          <article
            id="solarmax"
            className="scroll-mt-20 overflow-hidden rounded-md border border-line bg-white shadow-site"
          >
            <div className="grid gap-6 p-6 lg:grid-cols-[205px_minmax(0,1fr)_220px]">
              <div>
                <div className="inline-block rounded-full bg-pagebg-soft px-3 py-1 text-[14px] font-bold text-subtle">
                  #3 Budget Pick
                </div>
                <h3 className="mt-2 font-serif text-[22px] font-extrabold text-navy">
                  SolarMax 10W
                </h3>
                <img
                  src={PRODUCT3_IMAGE_URL}
                  alt="SolarMax 10W bug zapper"
                  loading="lazy"
                  decoding="async"
                  className="mt-3 h-44 w-full rounded-md border border-line object-contain shadow-site"
                />
              </div>
              <div>
                <p className="text-[17px] font-semibold text-ink">
                  Best for: Anyone with a small patio, balcony, or close-range
                  sitting area who wants the cheapest way to try solar mosquito
                  defense.
                </p>
                <ul className="mt-4 space-y-2.5">
                  <Bullet type="good">
                    <strong>Lowest price at $39.99</strong> — the cheapest option
                    in our comparison.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Rated for 870 sq. ft. of coverage</strong> — enough
                    for a small patio or balcony.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>Weaker solar performance</strong> — less reliable as an
                    automatic defense.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>Weak low-sun hold</strong> — faded faster when the
                    weather was not ideal.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>Light-rain build only</strong> — less confidence as a
                    leave-outside solution.
                  </Bullet>
                </ul>
                <div className="mt-4 rounded-md border-l-[3px] border-brand bg-pagebg-soft px-4 py-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">Bottom line:</strong> SolarMax makes
                  sense if price is the main priority and you only need help in a
                  small area. It gives up the exact things that made the #1 pick
                  win: stronger solar performance, better low-sun hold, wider
                  coverage, and more durable outdoor construction.
                </div>
              </div>
              <ScorePanel
                score="4.2"
                stars={4}
                cta="Compare against #1"
                ctaHref="#novavolt"
                note="$39.99 · small-area budget pick"
              />
            </div>
          </article>

          {/* NICHE USE CASES */}
          <div
            id="rejects"
            className="scroll-mt-20 rounded-md border border-line bg-white p-6 shadow-site"
          >
            <h3 className="font-serif text-[22px] font-extrabold text-navy">
              Niche Use Cases
            </h3>
            <div className="mt-4 space-y-5">
              <div className="border-b border-line-light pb-5">
                <div className="inline-block rounded-full bg-[#fbeae8] px-3 py-1 text-[14px] font-bold text-bad">
                  #4 Weak Value
                </div>
                <p className="mt-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">BudgetBeam Solar</strong> — At
                  $34.99, it is cheap, but it missed the core reason NovaVolt won.
                  It only covers 500 sq. ft., uses a basic solar panel, has weaker
                  UV draw, and holds poorly in low sun. Fine as a cheap starter for
                  a tiny area, but not dependable enough for automatic mosquito
                  defense.
                </p>
              </div>
              <div>
                <div className="inline-block rounded-full bg-[#fbeae8] px-3 py-1 text-[14px] font-bold text-bad">
                  #5 Weakest Tested
                </div>
                <p className="mt-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">EcoLite Solar</strong> — Despite
                  its $49.99 price, EcoLite posted the weakest automatic-defense
                  performance in the group. It had just 175 sq. ft. of coverage,
                  the weakest solar performance, the worst low-sun hold, and the
                  lowest bug draw.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LONG REVIEW */}
      <section className="mx-auto mt-16 max-w-site scroll-mt-20 px-5 sm:px-7" id="review">
        <div className="mb-2 text-[14px] font-bold uppercase tracking-[0.08em] text-brand">
          Why #1 Won
        </div>
        <h2 className="font-serif text-[28px] font-extrabold text-navy sm:text-[32px]">
          The Test Stopped Being Close Once We Judged Automatic Defense
        </h2>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          <div className="rounded-md border border-line bg-white p-5 shadow-site">
            <h3 className="font-serif text-[21px] font-bold text-navy">
              Full-acre coverage changed the catch pattern.
            </h3>
            <p className="mt-2 text-[17px] leading-relaxed text-ink">
              At 6 a.m., the NovaVolt tray was consistently packed while smaller
              coverage units were sparse. The full-acre attraction radius pulled
              bugs from a wider zone instead of only protecting a patio corner.
            </p>
          </div>
          <div className="rounded-md border border-line bg-white p-5 shadow-site">
            <h3 className="font-serif text-[21px] font-bold text-navy">
              Solar consistency mattered more than claims.
            </h3>
            <p className="mt-2 text-[17px] leading-relaxed text-ink">
              The strongest solar pull and best low-sun hold let NovaVolt keep
              working after imperfect weather. Weaker panels faded when mosquitoes
              were still active.
            </p>
          </div>
          <div className="rounded-md border border-line bg-white p-5 shadow-site">
            <h3 className="font-serif text-[21px] font-bold text-navy">
              Rain-safe durability preserved the automatic advantage.
            </h3>
            <p className="mt-2 text-[17px] leading-relaxed text-ink">
              A zapper that has to be brought inside loses the point. NovaVolt’s
              leave-outside build, 365nm UV attraction, and 4,500V grid made it
              the most dependable nightly defense.
            </p>
          </div>
        </div>
      </section>

      {/* MID CTA */}
      <section className="mx-auto mt-16 max-w-site px-5 sm:px-7" id="deal">
        <div className="overflow-hidden rounded-md bg-gradient-to-br from-navy to-navy-2 p-8 text-center text-white shadow-site-md before:block before:h-1 before:bg-cta before:content-['']">
          <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-star">
            ★ #1 Best Overall
          </div>
          <div className="mt-2 font-serif text-[30px] font-extrabold">
            NovaVolt Solar
          </div>
          <div className="mt-2 text-[17px] text-[#c2cedb]">
            Widest Coverage in Our Test · Rain + Hose-Safe · Full 1-Acre Coverage
          </div>
          <div className="mx-auto mt-1 max-w-xl text-[15px] text-[#9fb0c4]">
            365nm UV · 4,500V Kill Grid · Strongest Solar Pull · All-Night Runtime · 90-Day Money-Back
          </div>
          <a
            {...offerLinkProps}
            aria-label="See today's NovaVolt Solar offer"
            className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-md bg-gradient-to-b from-cta to-cta-hover px-8 py-3.5 text-[18px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
          >
            See Today&apos;s NovaVolt Offer →
          </a>
          <div className="mt-3 text-[15px] text-[#9fb0c4]">
            From $59.40 · Express shipping · No subscription
          </div>
        </div>
      </section>

      {/* BUYING GUIDE SPLIT */}
      <section
        className="mx-auto mt-16 max-w-site scroll-mt-20 px-5 sm:px-7"
        id="warnings"
      >
        <span className="block scroll-mt-20" id="buying-red-flags" aria-hidden="true" />
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-md border border-line bg-white p-6 shadow-site">
            <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-bad">
              Buying Red Flags
            </div>
            <h3 className="mt-1 font-serif text-[23px] font-extrabold text-navy">
              What Disqualifies a Solar Bug Zapper
            </h3>
            <div className="mt-4 space-y-4">
              {[
                {
                  t: "Big solar claims with weak real-world charge performance.",
                  d: "Automatic defense starts with stored power. If a unit charges slowly or inconsistently, it usually fades when mosquitoes are still active.",
                },
                {
                  t: "Low-sun performance that only works on perfect days.",
                  d: "A solar zapper should not need perfect weather to be useful. Units that struggled after cloudy afternoons or shaded conditions lost major points.",
                },
                {
                  t: "Wide coverage claims with weak bug draw.",
                  d: "A big coverage number means little if the unit does not actually pull bugs toward the zap zone. Coverage and attraction have to work together.",
                },
                {
                  t: "Outdoor-ready builds that need babysitting.",
                  d: "If you have to bring it inside every time it rains, it loses the whole automatic advantage. The best units were the ones we could leave outside with confidence.",
                },
              ].map((w) => (
                <div key={w.t} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-bad text-[15px] font-bold text-white">
                    !
                  </span>
                  <div>
                    <div className="text-[17px] font-bold text-navy">{w.t}</div>
                    <div className="text-[16px] leading-relaxed text-subtle">
                      {w.d}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[15px] italic text-faint">
              Units that showed one or more of these problems struggled in our
              ranking.
            </p>
          </div>

          <div className="rounded-md border border-line bg-white p-6 shadow-site">
            <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-good">
              How We Tested
            </div>
            <h3 className="mt-1 font-serif text-[23px] font-extrabold text-navy">
              The Four Things That Decided the Ranking
            </h3>
            <div className="mt-4 space-y-4">
              {[
                {
                  t: "Solar charge performance.",
                  d: "We compared how consistently each unit charged during the day, because stronger solar performance is the foundation of automatic defense.",
                },
                {
                  t: "Low-sun hold after imperfect weather.",
                  d: "We watched how units performed after cloudy stretches, shade, and less-than-perfect sunlight. This separated the dependable units from the sunny-day-only designs.",
                },
                {
                  t: "Coverage and bug draw.",
                  d: "We looked at the size of the defense zone, UV attraction strength, zap performance, and overnight tray results together — not just the biggest number on the box.",
                },
                {
                  t: "Outdoor durability.",
                  d: "We checked which units could stay outside through normal backyard conditions without constant bringing in, drying out, or babysitting.",
                },
              ].map((m) => (
                <div key={m.t} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-good text-[15px] font-bold text-white">
                    ✓
                  </span>
                  <div>
                    <div className="text-[17px] font-bold text-navy">{m.t}</div>
                    <div className="text-[16px] leading-relaxed text-subtle">
                      {m.d}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-16 max-w-site scroll-mt-20 px-5 sm:px-7" id="faq">
        <SectionTitle>Frequently Asked Questions</SectionTitle>
        <dl className="divide-y divide-line-light rounded-md border border-line bg-white px-6 shadow-site">
          {FAQS.map((f) => (
            <div key={f.q} className="py-5">
              <dt className="font-serif text-[20px] font-bold text-navy">
                {f.q}
              </dt>
              <dd className="mt-2 text-[17px] leading-relaxed text-ink">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* FINAL RECOMMENDATION */}
      <section className="mx-auto mt-16 max-w-site px-5 sm:px-7">
        <div className="rounded-md border border-line bg-brand-soft p-8 text-center shadow-site">
          <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-brand">
            Final Recommendation
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-[20px] leading-relaxed text-ink">
            After weeks of side-by-side testing, the verdict isn&apos;t subtle. {" "}
            <strong className="text-navy">NovaVolt Solar</strong> cleared more
            ground, ran longer per charge, and shrugged off the rain better than
            every other unit we put in the yard. If you&apos;ve spent a single night
            swatting on your own patio, you already know which solar unit is worth
            trying — and the 90-day guarantee means there&apos;s no real downside to
            finding out.
          </p>
          <a
            {...offerLinkProps}
            aria-label="Check NovaVolt availability"
            className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-md bg-gradient-to-b from-cta to-cta-hover px-8 py-3.5 text-[18px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
          >
            Check NovaVolt Availability →
          </a>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[15px] font-semibold text-subtle">
            <span>✓ From $59.40</span>
            <span>✓ Express Shipping</span>
            <span>✓ 90-Day Guarantee</span>
          </div>
        </div>
      </section>

      {/* AUTHOR */}
      <section className="mx-auto mt-12 max-w-site px-5 sm:px-7">
        <div className="flex flex-col items-start gap-4 rounded-md border border-line bg-white p-6 shadow-site sm:flex-row sm:items-center">
          <span className="block h-16 w-16 shrink-0 overflow-hidden rounded-full border border-line">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Fe9508f1e32b34813a11957a3abee3959%2Fe53fc148d3da4bac9ad2e9d6adbd4ff5?format=webp&width=160&height=160"
              alt="Mark Ellison"
              width={64}
              height={64}
              loading="lazy"
              decoding="async"
              className="h-full w-full scale-125 object-cover object-top"
            />
          </span>
          <div>
            <div className="font-serif text-[20px] font-extrabold text-navy">
              Mark Ellison
            </div>
            <div className="text-[15px] font-semibold uppercase tracking-[0.04em] text-faint">
              Senior Reviewer · Outdoor &amp; Home Comfort
            </div>
            <p className="mt-2 text-[16px] leading-relaxed text-subtle">
              Mark spent 8 years as a product tester at an outdoor gear retailer
              before moving into consumer review writing. He focuses on home pest
              control, patio comfort gear, and seasonal outdoor products, with an
              emphasis on real-world performance, ownership cost across a season,
              and verifiable specs. He remains independent of the brands he
              covers.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

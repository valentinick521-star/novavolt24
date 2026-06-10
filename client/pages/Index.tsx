import { OFFER_URL } from "@/components/SiteLayout";
import { NOVAVOLT_IMAGE_URL, Stars } from "./index-shared";
import IndexBelowFold from "./IndexBelowFold";

const offerLinkProps = {
  href: OFFER_URL,
  target: "_blank",
  rel: "nofollow sponsored noopener",
};

export default function Index() {
  return (
    <>
      {/* HERO */}
      <section className="mx-auto max-w-site px-5 pt-3.5 sm:px-7 sm:pt-5" id="top">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_310px] lg:items-start lg:gap-10">
          <div>
            <h1 className="font-serif text-[clamp(29px,4.6vw,44px)] font-extrabold leading-[1.1] text-navy">
              Top 5 Best Bug Zappers of 2026
            </h1>
            <div className="mt-4 flex items-center gap-2.5 border-y border-line-light py-3">
              <span className="block h-[34px] w-[34px] shrink-0 overflow-hidden rounded-full border border-line">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fe9508f1e32b34813a11957a3abee3959%2Fe53fc148d3da4bac9ad2e9d6adbd4ff5?format=webp&width=96&height=96"
                  alt="Mark Ellison"
                  width={76}
                  height={76}
                  decoding="async"
                  className="h-full w-full scale-125 object-cover object-top"
                />
              </span>
              <div className="text-[15px] leading-tight">
                <div className="font-semibold text-ink">
                  By Mark Ellison · Senior Reviewer
                </div>
                <div className="text-[13px] font-semibold uppercase tracking-[0.04em] text-faint">
                  Updated June 2026
                </div>
              </div>
            </div>

            <p className="mt-4 font-serif text-[clamp(19px,3vw,24px)] font-bold leading-[1.28] text-[#0d2848]">
              Most mosquito solutions promise the same thing. We ran our own
              tests to find out which actually let people enjoy their backyards
              again.
            </p>

            <div className="mt-5 text-[17px] leading-[1.72] text-[#1f2d3d] sm:text-[18px]">
              <p>
                The best results came from one simple difference: automatic defense.
                Mosquitoes do not stop when sprays fade, candles burn out, refills
                run dry, or weak solar zappers lose power. That changed what
                mattered: the winning zapper had to turn mosquito defense from
                something you manage into something that could keep showing up as
                long as mosquitoes did.
              </p>
            </div>

            <div className="mt-5 rounded-md border border-brand/25 bg-brand-soft p-4 shadow-site">
              <div className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-brand">
                Key Finding
              </div>
              <p className="mt-1 text-[17px] leading-[1.65] text-[#1f2d3d]">
                <strong className="text-navy">What separated the winner:</strong>{" "}
                Mosquitoes keep coming every night. The best zapper needs to keep
                working every night — without sprays, refills, or daily setup.
              </p>
            </div>

          </div>

          {/* Top pick card */}
          <aside
            className="rounded-b-md border border-t-[3px] border-line border-t-brand bg-white p-5 text-center shadow-site sm:p-6 lg:sticky lg:top-[82px] lg:self-start"
            id="top-pick"
            data-section="top-pick-card"
          >
            <a
              {...offerLinkProps}
              aria-label="See today's NovaVolt Solar offer"
              className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#5076d9] px-3 py-1 text-[13px] font-extrabold uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-90"
            >
              <span>★</span> #1 Best Overall
            </a>
            <a
              {...offerLinkProps}
              aria-label="See today's NovaVolt Solar offer"
              className="mt-4 block font-serif text-[26px] font-extrabold text-navy underline-offset-4 hover:text-brand hover:underline"
            >
              NovaVolt Solar
            </a>
            <div className="mt-3 flex items-center justify-center gap-3">
              <a
                {...offerLinkProps}
                aria-label="See today's NovaVolt Solar offer"
                className="block shrink-0 rounded-md border border-line bg-white p-1 shadow-site transition-opacity hover:opacity-90"
              >
                <img
                  src={NOVAVOLT_IMAGE_URL}
                  alt="NovaVolt Solar bug zapper"
                  width={72}
                  height={72}
                  decoding="async"
                  className="h-14 w-14 object-contain"
                />
              </a>
              <div className="text-left">
                <div className="font-serif text-[34px] font-extrabold leading-none text-navy">
                  5.0
                </div>
                <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-faint">
                  Editor Score
                </div>
                <Stars filled={5} label="Five star editorial rating. Best overall." />
              </div>
            </div>
            <a
              {...offerLinkProps}
              data-cta="hero-card-offer"
              data-hero-offer="true"
              aria-label="See today's NovaVolt Solar offer"
              className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-md bg-gradient-to-b from-cta to-cta-hover px-4 py-3.5 text-[17px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
            >
              See Today&apos;s Offer →
            </a>
            <a
              {...offerLinkProps}
              aria-label="See NovaVolt pricing and guarantee details"
              className="mt-3 block rounded-md bg-cta-soft px-3 py-2 text-[14px] font-bold text-cta-hover underline-offset-2 hover:underline"
            >
              From $59.40 · Express shipping · 90-day money-back
            </a>
            <p className="mt-4 text-[16px] leading-relaxed text-subtle">
              The clear winner from start to finish — not because it made the
              biggest mosquito claims, but because it delivered the best mix of
              strong solar charging, long-lasting runtime, steady bug draw, and
              real outdoor durability.
            </p>
          </aside>
        </div>
      </section>

      <IndexBelowFold />
    </>
  );
}

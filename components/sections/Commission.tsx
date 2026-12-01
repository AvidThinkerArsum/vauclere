"use client";

import { SITE } from "@/lib/site";
import { Eyebrow, Rise, Words } from "@/components/ui/Reveal";

/** The concrete part of a quiet sale: slots, lead time, deposit, the four steps and where viewings happen. */
export function Commission() {
  const c = SITE.commission;
  return (
    <section id="commission" className="relative bg-bone text-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-28 sm:px-10 md:py-40 lg:px-[5.5vw]">
        <Rise>
          <Eyebrow n="05" className="text-ink-2">
            {c.eyebrow}
          </Eyebrow>
        </Rise>
        <h2 className="display mt-10 max-w-[14ch] text-[3.2rem] sm:text-7xl lg:max-w-none lg:text-[6.6rem]">
          <Words text={c.headline} />{" "}
          <br className="hidden lg:block" />
          <Words italic={c.headlineItalic} delay={0.12} className="text-moss-2" />
        </h2>

        {/* Terms */}
        <dl className="mt-16 grid grid-cols-1 border-t border-ink/15 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
          {c.terms.map((t, i) => (
            <Rise key={t.label} delay={0.06 * i} className="border-b border-ink/15 py-8 sm:px-6 sm:odd:pl-0 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              <dt className="eyebrow text-ink-2">{t.label}</dt>
              <dd className="mt-4">
                <span className="display block text-[2.6rem] text-moss md:text-5xl">{t.value}</span>
                <span className="mt-3 block max-w-[22rem] text-[14px] leading-relaxed text-ink-2">{t.note}</span>
              </dd>
            </Rise>
          ))}
        </dl>

        <div className="mt-20 grid grid-cols-1 gap-16 md:mt-28 lg:grid-cols-12">
          {/* Steps */}
          <ol className="lg:col-span-7">
            {c.steps.map((s, i) => (
              <li key={s.title} className="border-t border-ink/15">
                <Rise delay={0.06 * i} className="grid grid-cols-[3.2rem_1fr] gap-x-4 py-7 sm:grid-cols-[4.5rem_1fr]">
                  <span className="wordmark pt-1.5 text-[0.8rem] text-ink-2">0{i + 1}</span>
                  <div>
                    <h3 className="display text-[2rem] sm:text-[2.4rem]">{s.title}</h3>
                    <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-2">{s.detail}</p>
                  </div>
                </Rise>
              </li>
            ))}
          </ol>

          {/* Places + CTA */}
          <Rise delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <div className="bg-paper p-7 sm:p-9">
              <p className="eyebrow text-ink-2">{c.places.label}</p>
              <ul className="mt-6 space-y-3">
                {c.places.list.map((pl) => (
                  <li key={pl} className="flex items-baseline gap-3 text-[15px]">
                    <span aria-hidden className="h-px w-5 shrink-0 translate-y-[-4px] bg-current opacity-40" />
                    {pl}
                  </li>
                ))}
              </ul>
              <a
                href="#inquiry"
                className="wide mt-9 inline-flex min-h-12 w-full items-center justify-between gap-3 bg-moss px-6 text-[0.62rem] text-paper transition-transform hover:-translate-y-0.5"
              >
                Request a viewing <span aria-hidden>→</span>
              </a>
              <p className="mt-4 text-[13px] leading-relaxed text-ink-2">We reply within one working day, from a person, not a system.</p>
            </div>
          </Rise>
        </div>
      </div>
    </section>
  );
}

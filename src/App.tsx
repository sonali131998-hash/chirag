import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Mail, Phone, Globe } from 'lucide-react';
import heroCafeImg from './assets/images/hero_cafe_hospitality_1797020220310.jpg';
import strategyDeskImg from './assets/images/strategy_editorial_table_1797020219303.jpg';

const SCOPE_ITEMS = [
  {
    index: '01',
    service: 'Marketing Direction',
    description:
      'Monthly marketing priorities, campaign themes and a practical action plan.',
  },
  {
    index: '02',
    service: 'Brand Positioning',
    description:
      'Messaging, promotional angles and consistency in how the cafe is presented.',
  },
  {
    index: '03',
    service: 'Campaign Planning',
    description:
      'Planning promotions around menu highlights, offers, occasions and cafe activities.',
  },
  {
    index: '04',
    service: 'Influencer Coordination',
    description:
      'Identifying relevant local creators and coordinating collaboration opportunities.',
  },
  {
    index: '05',
    service: 'Paid Promotion Strategy',
    description:
      'Planning and reviewing Meta/Instagram promotion activity within the agreed ad budget.',
  },
  {
    index: '06',
    service: 'Local Marketing',
    description:
      'Exploring relevant local tie-ups, community opportunities and footfall-focused initiatives.',
  },
  {
    index: '07',
    service: 'Performance Review',
    description:
      'Reviewing campaign results and recommending next steps based on performance.',
  },
];

const EXECUTION_NOTES = [
  {
    index: '01',
    title: 'Direct Ad Platform Billing',
    text: 'Meta/Instagram advertising spend is separate from the VYSNIX professional retainer and should be paid directly to the advertising platform by the cafe.',
  },
  {
    index: '02',
    title: 'External & Event Costs',
    text: 'Influencer fees, complimentary meals, event expenses, printing, third-party subscriptions and other external costs are not included unless agreed separately.',
  },
  {
    index: '03',
    title: 'Leadership & Coordination Scope',
    text: 'The engagement covers marketing leadership, planning and coordination. On-site shooting, video editing, graphic design and content production are not included in this scope.',
  },
  {
    index: '04',
    title: 'Website Fee & Hosting Terms',
    text: 'The ₹15,000 website fee is a one-time development charge. The ₹200 monthly maintenance fee is recurring; hosting, domain renewals or paid third-party services, if applicable, should be confirmed separately.',
  },
];

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  caption,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#F1EDE4] border border-[#171B35]/10 ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full min-h-[280px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F1EDE4] via-[#FAF8F4] to-[#D8E6D8]">
          <span className="font-display text-lg font-bold tracking-[0.16em] text-[#171B35]">
            VYSNIX
          </span>
          <span className="mt-2 text-xs text-[#171B35]/60 max-w-[240px]">
            {alt}
          </span>
        </div>
      )}
      {caption && (
        <figcaption className="px-4 py-2.5 bg-[#FAF8F4]/95 border-t border-[#171B35]/10 text-[11px] font-medium tracking-[0.04em] text-[#171B35]/65">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF8F4] text-[#171B35]">
      {/* Top Bar Contract: 3 zones — Wordmark | 4 Single-line Nav Links | 1 Primary CTA */}
      <header className="sticky top-0 z-40 bg-[#FAF8F4]/92 backdrop-blur-md border-b border-[#171B35]/10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-[17px] font-extrabold tracking-[0.2em] text-[#171B35] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171B35]"
          >
            VYSNIX
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[13.5px] font-medium text-[#171B35]/70"
          >
            <a
              href="#overview"
              className="hover:text-[#171B35] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#171B35]"
            >
              Overview
            </a>
            <a
              href="#scope"
              className="hover:text-[#171B35] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#171B35]"
            >
              Scope
            </a>
            <a
              href="#investment"
              className="hover:text-[#171B35] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#171B35]"
            >
              Investment
            </a>
            <a
              href="#notes"
              className="hover:text-[#171B35] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#171B35]"
            >
              Notes
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="px-4 py-2 text-[13px] font-semibold text-[#FAF8F4] bg-[#171B35] hover:bg-[#23294E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171B35]"
            >
              Contact VYSNIX
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-12 pb-16 lg:pt-20 lg:pb-24 px-6 lg:px-10 max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-between py-2"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium tracking-[0.06em] text-[#2A4B3C]">
                  <span>Prepared for Gunjan</span>
                  <span aria-hidden="true" className="text-[#171B35]/30">·</span>
                  <span>Marketing Management, Growth &amp; Website Development</span>
                </div>

                <h1 className="mt-6 font-display text-[clamp(2.6rem,5vw,4.25rem)] font-extrabold tracking-[-0.03em] leading-[1.03] text-[#171B35] text-balance">
                  Cafe Marketing Proposal
                </h1>

                <div className="w-16 h-[2px] bg-[#2A4B3C] my-8" />

                <p className="text-[17px] lg:text-[18.5px] leading-[1.65] text-[#171B35]/80 max-w-[540px]">
                  A structured approach to building local awareness, promoting the cafe and driving walk-in customers.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => scrollToSection('scope')}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-[14px] font-semibold bg-[#171B35] text-[#FAF8F4] hover:bg-[#23294E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171B35]"
                  >
                    <span>Explore Proposal Scope</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#investment"
                    className="text-[14px] font-semibold text-[#171B35] border-b border-[#171B35]/35 pb-0.5 hover:border-[#171B35] transition-colors"
                  >
                    Review Investment
                  </a>
                </div>
              </div>

              <div className="mt-12 pt-6 border-t border-[#171B35]/12 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-[#171B35]/65">
                <div>
                  <span className="text-[#171B35]/45 mr-2">Prepared by</span>
                  <span className="font-semibold text-[#171B35]">VYSNIX</span>
                  <span className="mx-2 text-[#171B35]/30">·</span>
                  <span>Chirag Chokra</span>
                </div>
                <div className="text-[11.5px] tracking-[0.12em] uppercase font-semibold text-[#2A4B3C]">
                  Marketing Management • Paid Promotion • Website
                </div>
              </div>
            </motion.div>

            {/* Right Visual Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <EditorialImage
                src={heroCafeImg}
                alt="Minimalist specialty cafe interior with warm limestone walls, dark walnut espresso counter, and natural daylight"
                className="h-full min-h-[340px] lg:min-h-[460px]"
              />
            </motion.div>
          </div>

          {/* Full-width Key Commercial Summary Strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 border border-[#171B35]/12 bg-[#FFFFFF] divide-y md:divide-y-0 md:divide-x divide-[#171B35]/12">
            <div className="px-7 py-6">
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#171B35]/50">
                Engagement Role
              </div>
              <div className="mt-2 font-display text-[20px] font-bold text-[#171B35]">
                External Marketing Lead
              </div>
              <p className="mt-1 text-[13px] text-[#171B35]/65">
                Planning, coordination and performance review
              </p>
            </div>

            <div className="px-7 py-6 bg-[#D8E6D8]/35">
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#2A4B3C]">
                First-Month Allocation
              </div>
              <div className="mt-2 font-display text-[22px] font-extrabold tabular-nums text-[#171B35]">
                ₹25,000–₹27,000
              </div>
              <p className="mt-1 text-[13px] text-[#171B35]/70">
                Combined monthly marketing &amp; ad allocation
              </p>
            </div>

            <div className="px-7 py-6">
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#171B35]/50">
                Website Development
              </div>
              <div className="mt-2 font-display text-[22px] font-extrabold tabular-nums text-[#171B35]">
                ₹15,000 <span className="text-[13px] font-medium text-[#171B35]/60">one-time</span>
              </div>
              <p className="mt-1 text-[13px] text-[#171B35]/65 tabular-nums">
                Plus ₹200 / month recurring maintenance
              </p>
            </div>
          </div>
        </section>

        {/* Section 01: Engagement Overview */}
        <section
          id="overview"
          className="scroll-mt-16 bg-[#F1EDE4] border-y border-[#171B35]/10 py-16 lg:py-24 px-6 lg:px-10"
        >
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <EditorialImage
                src={strategyDeskImg}
                alt="Creative strategy desk with linen paper, ceramic espresso cup, and muted botanical sage accents"
                className="aspect-[4/3]"
              />
            </div>

            <div className="lg:col-span-7">
              <div className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#2A4B3C]">
                01. Engagement Overview
              </div>

              <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] leading-[1.15] text-[#171B35] text-balance">
                Consistent marketing direction built to drive walk-in customers
              </h2>

              <div className="mt-7 space-y-5 text-[16px] leading-[1.7] text-[#171B35]/85 max-w-[620px]">
                <p>
                  VYSNIX will work as the cafe&apos;s external marketing lead, focusing on planning, coordination and performance review.
                </p>
                <p>
                  The engagement is intended to create a consistent marketing direction and support the cafe&apos;s primary objective: increasing local awareness and walk-in footfall.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Scope of Marketing Management */}
        <section
          id="scope"
          className="scroll-mt-16 py-16 lg:py-24 px-6 lg:px-10 max-w-[1200px] mx-auto"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#171B35]/15">
            <div>
              <div className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#2A4B3C]">
                02. Scope of Marketing Management
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] leading-[1.15] text-[#171B35]">
                Seven focused areas of marketing leadership
              </h2>
            </div>
            <p className="text-[14px] text-[#171B35]/65 max-w-[340px]">
              Structured monthly planning, local visibility, paid promotion strategy and review.
            </p>
          </div>

          <div className="mt-8 border border-[#171B35]/12 bg-[#FFFFFF] divide-y divide-[#171B35]/10">
            {SCOPE_ITEMS.map((item, idx) => (
              <div
                key={item.index}
                className={`grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 px-6 lg:px-8 py-6 transition-colors duration-150 hover:bg-[#D8E6D8]/25 ${
                  idx % 2 === 1 ? 'bg-[#FAF8F4]' : 'bg-[#FFFFFF]'
                }`}
              >
                <div className="md:col-span-1 tabular-nums font-display text-[13px] font-bold text-[#2A4B3C] pt-0.5">
                  {item.index}
                </div>
                <div className="md:col-span-4 font-display text-[17px] font-bold text-[#171B35]">
                  {item.service}
                </div>
                <div className="md:col-span-7 text-[15px] leading-[1.6] text-[#171B35]/80">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 03: Commercials & Ongoing Investment */}
        <section
          id="investment"
          className="scroll-mt-16 bg-[#171B35] text-[#FAF8F4] py-16 lg:py-24 px-6 lg:px-10"
        >
          <div className="max-w-[1200px] mx-auto">
            <div className="pb-10 border-b border-[#FAF8F4]/15">
              <div className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D8E6D8]">
                03. Commercials &amp; Investment
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] leading-[1.15] text-[#FFFFFF]">
                Transparent first-month allocation and website pricing
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* First Month Commercials */}
              <div className="lg:col-span-7 bg-[#FAF8F4] text-[#171B35] p-7 lg:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#171B35]/12">
                    <h3 className="font-display text-[20px] font-extrabold text-[#171B35]">
                      Commercials – First Month
                    </h3>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171B35]/50">
                      INR (₹)
                    </span>
                  </div>

                  <div className="mt-6 border border-[#171B35]/12 divide-y divide-[#171B35]/10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 px-5 py-4.5 bg-[#D8E6D8] items-center">
                      <div className="font-display text-[15px] font-bold text-[#171B35]">
                        Monthly marketing allocation
                      </div>
                      <div className="sm:text-right font-display text-[20px] font-extrabold tabular-nums text-[#171B35]">
                        ₹25,000–₹27,000
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 px-5 py-4 bg-[#FFFFFF] items-center">
                      <div className="text-[14.5px] font-medium text-[#171B35]/85">
                        Suggested Meta/Instagram ad spend
                      </div>
                      <div className="sm:text-right font-display text-[17px] font-bold tabular-nums text-[#171B35]">
                        ₹10,000–₹12,000
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 px-5 py-4 bg-[#FAF8F4] items-center">
                      <div className="text-[14.5px] font-medium text-[#171B35]/85">
                        VYSNIX professional retainer
                      </div>
                      <div className="sm:text-right font-display text-[17px] font-bold tabular-nums text-[#171B35]">
                        ₹13,000–₹17,000
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-6 pt-5 border-t border-[#171B35]/12 text-[13.5px] leading-[1.6] text-[#171B35]/75">
                  The first-month split above reflects the proposed total monthly allocation discussed. The final retainer amount within the range will be confirmed before commencement.
                </p>
              </div>

              {/* Website Development & Month Two Onwards */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="bg-[#FFFFFF] text-[#171B35] p-7 lg:p-8">
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#171B35]/12">
                    <h3 className="font-display text-[20px] font-extrabold text-[#171B35]">
                      Website Development
                    </h3>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171B35]/50">
                      Build &amp; Upkeep
                    </span>
                  </div>

                  <div className="mt-5 divide-y divide-[#171B35]/10 border border-[#171B35]/12">
                    <div className="flex items-center justify-between gap-4 px-5 py-4 bg-[#FFFFFF]">
                      <div>
                        <div className="text-[14.5px] font-bold text-[#171B35]">
                          Website development (one-time)
                        </div>
                        <div className="text-[12px] text-[#171B35]/55">
                          One-time development charge
                        </div>
                      </div>
                      <div className="font-display text-[19px] font-extrabold tabular-nums text-[#171B35] shrink-0">
                        ₹15,000
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 px-5 py-4 bg-[#F1EDE4]">
                      <div>
                        <div className="text-[14.5px] font-bold text-[#171B35]">
                          Website maintenance
                        </div>
                        <div className="text-[12px] text-[#171B35]/55">
                          Recurring monthly fee
                        </div>
                      </div>
                      <div className="font-display text-[17px] font-bold tabular-nums text-[#171B35] shrink-0">
                        ₹200 / month
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#23294E] border border-[#FAF8F4]/12 text-[#FAF8F4] p-7 lg:p-8 flex-1 flex flex-col justify-center">
                  <div className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#D8E6D8]">
                    From Month Two Onwards
                  </div>
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[#FAF8F4]/85">
                    The monthly marketing allocation can be reviewed after the first month. The next month&apos;s advertising spend and management fee can be revised based on campaign performance, business priorities and the level of activity required. Any revised budget will be discussed and approved before it is committed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 04: Budget & Execution Notes + Working Principle */}
        <section
          id="notes"
          className="scroll-mt-16 py-16 lg:py-24 px-6 lg:px-10 max-w-[1200px] mx-auto"
        >
          <div className="pb-8 border-b border-[#171B35]/15">
            <div className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#2A4B3C]">
              04. Budget &amp; Execution Notes
            </div>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] leading-[1.15] text-[#171B35]">
              Scope clarity and financial boundaries
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXECUTION_NOTES.map((note) => (
              <div
                key={note.index}
                className="bg-[#FFFFFF] border border-[#171B35]/12 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#171B35]/10">
                    <h3 className="font-display text-[16px] font-bold text-[#171B35]">
                      {note.title}
                    </h3>
                    <span className="tabular-nums font-display text-[13px] font-bold text-[#2A4B3C]">
                      {note.index}
                    </span>
                  </div>
                  <p className="mt-4 text-[14.5px] leading-[1.65] text-[#171B35]/80">
                    {note.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Working Principle Highlight */}
          <div className="mt-10 bg-[#D8E6D8] border border-[#B5CCB5] px-7 py-8 lg:px-12 lg:py-10">
            <div className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#2A4B3C]">
              Strategic Approach
            </div>
            <p className="mt-3 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-bold leading-[1.4] text-[#171B35] max-w-[920px] text-balance">
              Working principle: start with a controlled first-month budget, review what is generating meaningful attention and visits, then scale only where the results justify it.
            </p>
          </div>
        </section>
      </main>

      {/* Footer & Direct Contact */}
      <footer
        id="contact"
        className="scroll-mt-16 bg-[#171B35] text-[#FAF8F4] pt-16 pb-12 px-6 lg:px-10"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FAF8F4]/15 items-end">
            <div className="lg:col-span-5">
              <div className="font-display text-[32px] font-extrabold tracking-[0.2em] text-[#FFFFFF] leading-none">
                VYSNIX
              </div>
              <p className="mt-4 text-[15px] text-[#FAF8F4]/75">
                Prepared by Chirag Chokra | VYSNIX
              </p>
              <p className="mt-1 text-[13px] text-[#D8E6D8]">
                Marketing Management · Growth · Website Development
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <a
                href="tel:+917972889606"
                className="group border border-[#FAF8F4]/15 bg-[#23294E]/60 hover:bg-[#23294E] p-5 transition-colors"
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#FAF8F4]/55">
                  <span>Phone</span>
                  <Phone className="w-3.5 h-3.5 text-[#D8E6D8]" aria-hidden="true" />
                </div>
                <div className="mt-3 font-display text-[14.5px] font-semibold tabular-nums text-[#FFFFFF] group-hover:underline">
                  +91 7972889606
                </div>
              </a>

              <a
                href="mailto:chiragchokra25@gmail.com"
                className="group border border-[#FAF8F4]/15 bg-[#23294E]/60 hover:bg-[#23294E] p-5 transition-colors"
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#FAF8F4]/55">
                  <span>Email</span>
                  <Mail className="w-3.5 h-3.5 text-[#D8E6D8]" aria-hidden="true" />
                </div>
                <div className="mt-3 font-display text-[13.5px] font-semibold text-[#FFFFFF] break-all group-hover:underline">
                  chiragchokra25@gmail.com
                </div>
              </a>

              <a
                href="https://vysnix.in"
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-[#FAF8F4]/15 bg-[#23294E]/60 hover:bg-[#23294E] p-5 transition-colors"
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#FAF8F4]/55">
                  <span>Website</span>
                  <Globe className="w-3.5 h-3.5 text-[#D8E6D8]" aria-hidden="true" />
                </div>
                <div className="mt-3 inline-flex items-center gap-1 font-display text-[14.5px] font-semibold text-[#FFFFFF] group-hover:underline">
                  <span>vysnix.in</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D8E6D8]" aria-hidden="true" />
                </div>
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#FAF8F4]/55">
            <div>Cafe Marketing Proposal · Prepared for Gunjan</div>
            <div>VYSNIX · Marketing Management • Paid Promotion • Website</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

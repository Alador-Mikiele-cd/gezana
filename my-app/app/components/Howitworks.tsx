"use client";

import { ShieldCheck, Compass, Users } from "lucide-react";

const BottomSection = () => {
  const features = [
    {
      title: "Trust, built in",
      description:
        "Verified listings and real people behind every home. No surprises, just peace of mind.",
      icon: ShieldCheck,
    },
    {
      title: "Find your feeling",
      description:
        "Search by what matters to you — from morning light to walkable streets.",
      icon: Compass,
    },
    {
      title: "People, not portals",
      description:
        "Connect directly with owners and agents who care about helping you find well.",
      icon: Users,
    },
  ];

  return (
    <section
      id="collection"
      className="bg-[#f2f1ef] px-6 py-20 sm:px-10 sm:py-24 lg:px-12 lg:py-[105px]"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Header */}
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#087b67] sm:text-[12px]">
            Why Keyla
          </p>

          <h2 className="mt-5 font-serif text-[38px] leading-[1.1] tracking-[-0.025em] text-[#102d28] sm:text-[43px] lg:text-[46px]">
            Home, but better.
          </h2>
        </div>

        {/* Features */}
        <div className="mt-16 grid gap-12 sm:grid-cols-3 sm:gap-10 lg:mt-[68px] lg:gap-[70px]">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article key={feature.title}>
                {/* Icon */}
                <div className="flex h-[60px] w-[60px] items-center justify-center rounded-[16px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
                  <Icon
                    size={26}
                    strokeWidth={1.7}
                    className="text-[#07876f]"
                  />
                </div>

                {/* Title */}
                <h3 className="mt-7 text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#12352d]">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-4 max-w-[340px] text-[16px] leading-[1.8] text-[#8b8170]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BottomSection;
"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
const TopSection = () => {
  return (
    <section className="bg-[#f8f8f7] px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 md:px-8 md:pt-16 lg:px-9 lg:pb-24 lg:pt-[120px]">
      <div className="mx-auto max-w-[1240px]">
        <div className="overflow-hidden rounded-[20px] bg-[#062f27] sm:rounded-[24px] lg:flex lg:min-h-[520px] lg:rounded-[28px]">
          {/* Left Content */}
          <div className="flex w-full flex-col justify-center px-6 py-10 sm:px-9 sm:py-12 md:px-12 md:py-14 lg:w-1/2 lg:px-16 lg:py-16 xl:px-20">
            {/* Small Heading */}
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#72d9bc] sm:text-[10px] md:text-[11px] lg:text-[12px]">
              The Keyla Difference
            </p>

            {/* Main Heading */}
            <h1 className="mt-4 max-w-[560px] font-serif text-[36px] leading-[1.05] tracking-[-0.035em] text-white sm:mt-5 sm:text-[42px] md:text-[48px] lg:mt-7 lg:text-[52px] xl:text-[58px]">
              More than a listing.{" "}
              <em className="font-serif font-normal italic text-[#73d9bb]">
                A feeling.
              </em>
            </h1>

            {/* Description */}
            <p className="mt-5 max-w-[510px] text-[14px] leading-[1.7] text-[#c6d8d2] sm:mt-6 sm:text-[15px] md:text-[16px] lg:mt-7 lg:text-[17px]">
              We believe finding a home should feel exciting, not exhausting.
              Every Keyla home is thoughtfully presented, honestly described,
              and ready for your next story.
            </p>

            {/* CTA */}
            <button
              type="button"
              className="group mt-7 flex w-fit items-center gap-2.5 text-[14px] font-semibold text-[#72d9bc] transition-opacity duration-200 hover:opacity-70 sm:mt-8 sm:text-[15px] lg:mt-10 lg:gap-3 lg:text-[16px]"
            >
              <Link href="/properties"></Link>

              <ArrowRight
                size={17}
                strokeWidth={1.7}
                className="transition-transform duration-200 group-hover:translate-x-1 sm:h-[18px] sm:w-[18px] lg:h-5 lg:w-5"
              />
            </button>
          </div>

          {/* Right Image */}
          <div className="relative h-[260px] w-full sm:h-[320px] md:h-[380px] lg:h-auto lg:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90"
              alt="Modern home interior"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSection;
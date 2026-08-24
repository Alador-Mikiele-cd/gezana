// app/components/Hero.tsx
"use client";

import { useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [mode, setMode] = useState<"buy" | "rent">("buy");

  return (
    <div className="relative min-h-screen flex flex-col px-5 pb-28 pt-6 sm:px-10 sm:pb-10">
      {/* Background image + overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
          alt="Modern house exterior"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-emerald-950/35 to-emerald-900/85" />
      </div>

      {/* Nav */}
      <nav className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-xl font-bold text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-emerald-700">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4.5 w-4.5">
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5 9.5V21h14V9.5" />
            </svg>
          </span>
          Gezana.
        </div>

        <ul className="hidden gap-8 text-[15px] text-white/90 md:flex">
          <li><a href="#" className="hover:text-white">Explore</a></li>
          <li><a href="#" className="hover:text-white">How it works</a></li>
          <li><a href="#" className="hover:text-white">Stories</a></li>
        </ul>

        <div className="flex items-center gap-3">
          <button className="hidden items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-50 md:flex">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            List your place
          </button>
          <div className="hidden items-center gap-2 rounded-full border border-white/25 bg-white/10 py-1 pl-1 pr-3.5 text-sm font-medium text-white md:flex">
            <Image
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
              alt="Maya"
              width={28}
              height={28}
              className="rounded-full object-cover"
            />
            Maya
          </div>
          <button aria-label="Open menu" className="text-white md:hidden">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="h-6.5 w-6.5">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero content */}
      <div className="flex flex-1 flex-col justify-center pt-8 max-w-[780px]">
        <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-xs text-white sm:mb-6 sm:text-[13px]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          A better way to find home
        </span>

        <h1 className="mb-5 text-[30px] font-bold leading-[1.08] tracking-tight text-white sm:text-[40px] md:text-[52px] lg:text-[62px]">
          Find a place you&apos;ll love to
          <br />
          call <em className="font-medium not-italic italic text-emerald-300">home.</em>
        </h1>

        <p className="mb-8 max-w-[480px] text-[15px] leading-relaxed text-white/85 sm:text-[17px]">
          Thoughtful homes, honest listings, and a simpler way to find your next chapter.
        </p>

        {/* Search card */}
        <div className="flex max-w-[720px] flex-wrap items-center gap-1.5 rounded-[18px] bg-white/[0.97] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.25)] sm:flex-nowrap sm:rounded-[20px] sm:bg-white">
          <div className="flex w-full shrink-0 rounded-[14px] bg-[#f1f1eb] p-1 sm:w-auto">
            <button
              onClick={() => setMode("buy")}
              className={`flex-1 rounded-[10px] px-4.5 py-2.5 text-sm font-semibold transition sm:flex-none sm:px-4.5 ${
                mode === "buy" ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500"
              }`}
            >
              Buy
            </button>
            <button
              onClick={() => setMode("rent")}
              className={`flex-1 rounded-[10px] px-4.5 py-2.5 text-sm font-semibold transition sm:flex-none sm:px-4.5 ${
                mode === "rent" ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500"
              }`}
            >
              Rent
            </button>
          </div>

          <div className="flex w-full min-w-0 flex-1 items-center gap-2 px-3 py-2.5">
            <svg viewBox="0 0 24 24" fill="none" stroke="#1f7a4d" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px] shrink-0">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <input
              type="text"
              placeholder="Where do you want to live?"
              className="w-full border-none bg-transparent text-[15px] text-neutral-900 outline-none placeholder:text-neutral-400"
            />
          </div>

          <div className="hidden h-7 w-px shrink-0 bg-neutral-200 sm:block" />

          <div className="hidden w-[60px] shrink-0 items-center justify-center px-3 py-2.5 sm:flex">
            <svg viewBox="0 0 24 24" fill="none" stroke="#1f7a4d" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
              <rect x="4" y="3" width="16" height="18" rx="1" />
              <path d="M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1" />
            </svg>
          </div>

          <button className="flex w-full shrink-0 items-center justify-center gap-2 rounded-[14px] bg-emerald-700 px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-emerald-800 sm:w-auto">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" className="h-[17px] w-[17px]">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            Search
          </button>
        </div>

        {/* Social proof */}
        <div className="mt-5 flex items-center gap-3 sm:mt-6">
          <div className="flex">
            {[
              "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
              "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
              "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80",
            ].map((src, i) => (
              <Image
                key={src}
                src={src}
                alt=""
                width={32}
                height={32}
                className={`rounded-full border-2 border-white/90 object-cover ${i !== 0 ? "-ml-2.5" : ""}`}
              />
            ))}
          </div>
          <span className="text-sm text-white/85">
            <strong className="text-white">12,000+</strong> people found their place with Keyla
          </span>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-neutral-200 bg-white px-5 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2.5 md:hidden">
        <a href="#" className="flex flex-col items-center gap-1 text-emerald-700">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[22px] w-[22px]">
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5 9.5V21h14V9.5" />
          </svg>
          <span className="text-[11px] font-medium">Home</span>
        </a>
        <a href="#" className="flex flex-col items-center gap-1 text-neutral-400">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[22px] w-[22px]">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <span className="text-[11px] font-medium">Explore</span>
        </a>
        <button
          aria-label="Add listing"
          className="-mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-700 shadow-[0_8px_20px_rgba(31,122,77,0.4)]"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.4} strokeLinecap="round" className="h-[22px] w-[22px]">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
        <a href="#" className="flex flex-col items-center gap-1 text-neutral-400">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[22px] w-[22px]">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z" />
          </svg>
          <span className="text-[11px] font-medium">Saved</span>
        </a>
        <a href="#" className="flex flex-col items-center gap-1 text-neutral-400">
          <Image
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
            alt=""
            width={22}
            height={22}
            className="rounded-full object-cover"
          />
          <span className="text-[11px] font-medium">You</span>
        </a>
      </div>
    </div>
  );
}
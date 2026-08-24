import Image from "next/image";
const Header = () => {
  return (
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

  )
}

export default Header
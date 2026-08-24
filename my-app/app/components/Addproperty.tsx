import Link from "next/link";

export default function Addproperty() {
  return (
    <section className="w-full px-5 py-8 sm:px-8 lg:px-10">
      <div
        className="
          mx-auto flex w-full max-w-[1240px]
          flex-col items-start justify-between
          gap-8 rounded-[30px]
          bg-[#ff542d]
          px-8 py-10
          sm:px-10 sm:py-12
          md:flex-row md:items-center
          lg:px-[60px] lg:py-[58px]
        "
      >
        {/* Text */}
        <div className="max-w-[620px]">
          <h2
            className="
              font-serif text-[38px]
              leading-[1.05] tracking-[-1.5px]
              text-white
              sm:text-[46px]
              md:text-[48px]
              lg:text-[50px]
            "
          >
            Have a place to share?
          </h2>

          <p
            className="
              mt-3 max-w-[560px]
              text-[16px] leading-[1.45]
              text-white/95
              sm:text-[18px]
            "
          >
            List your property with Keyla and reach people looking for a place
            just like yours.
          </p>
        </div>

        {/* Button */}
        <Link
          href="#"
          className="
            group flex shrink-0 items-center justify-center
            gap-5 rounded-[15px]
            bg-[#29271f]
            px-8 py-6
            text-[16px] font-semibold text-white
            transition-all duration-200
            hover:bg-[#1f1e18]
            hover:shadow-lg
            active:scale-[0.98]
            sm:min-w-[250px]
          "
        >
          <span>List your property</span>

          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            <path
              d="M4 10H16M16 10L11 5M16 10L11 15"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}

import Link from "next/link";

const exploreLinks = [
  { label: "All homes", href: "#" },
  { label: "For sale", href: "#" },
  { label: "For rent", href: "#" },
  { label: "Popular locations", href: "#" },
];

const gezanaLinks = [
  { label: "About us", href: "#" },
  { label: "How it works", href: "#" },
  { label: "Stories", href: "#" },
  { label: "Careers", href: "#" },
];

const supportLinks = [
  { label: "Help center", href: "#" },
  { label: "Contact us", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Privacy", href: "#" },
];

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-[#171717]">{title}</h3>

      <ul className="mt-7 space-y-6">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-[16px] text-[#8b8179] transition-colors hover:text-[#171717]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#eeeae6] bg-white">
      {/* Main footer */}
      <div className="mx-auto max-w-[1240px] px-9 py-14 lg:px-10 lg:py-[60px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#16845f]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 10.5L12 4L20 10.5V20H4V10.5Z"
                    stroke="white"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 20V13H15V20"
                    stroke="white"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <span className="text-[20px] font-bold tracking-[-0.5px] text-[#171717]">
                gezana.
              </span>
            </Link>

            <p className="mt-7 text-[16px] leading-6 text-[#8b8179]">
              Thoughtful homes for every chapter.
            </p>
          </div>

          {/* Explore */}
          <FooterLinks title="Explore" links={exploreLinks} />

          {/* Gezana */}
          <FooterLinks title="Gezana" links={gezanaLinks} />

          {/* Support */}
          <FooterLinks title="Support" links={supportLinks} />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#eeeae6]">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-9 py-6 lg:px-10">
          <p className="text-[14px] text-[#9a9189]">
            © 2024 Gezana. Made for finding home.
          </p>

          
        </div>
      </div>
    </footer>
  );
}


import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaXTwitter, FaGithub } from "react-icons/fa6";
import Logo from "./Logo";
import { CATEGORIES } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="mt-16 bg-secondary text-secondary-content">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed opacity-80">
            Pre-order fresh harvests straight from verified farmer groups across Bangladesh, and pay securely online.
          </p>
          <div className="mt-5 flex gap-2">
            {[
              { icon: FaFacebookF, label: "Facebook", href: "https://facebook.com" },
              { icon: FaXTwitter, label: "X", href: "https://x.com" },
              { icon: FaLinkedinIn, label: "LinkedIn", href: "https://linkedin.com" },
              { icon: FaGithub, label: "GitHub", href: "https://github.com/arafat-hossain12" },
            ].map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-accent hover:text-accent-content">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-3 font-bold">Explore</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link href="/batches" className="hover:underline">Harvest Batches</Link></li>
            <li><Link href="/ai" className="hover:underline">AI Assistant</Link></li>
            <li><Link href="/about" className="hover:underline">About</Link></li>
            <li><Link href="/register" className="hover:underline">Sell your harvest</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-bold">Crop categories</h3>
          <ul className="space-y-2 text-sm opacity-80">
            {CATEGORIES.map((c) => (
              <li key={c}><Link href={`/batches?category=${encodeURIComponent(c)}`} className="hover:underline">{c}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-bold">Contact</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li>ahrakib673@gmail.com</li>
            <li>01836080514</li>
            <li>Feni Sadar, Feni, Bangladesh</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs opacity-70">
        © {new Date().getFullYear()} KrishiHaat. All rights reserved.
      </div>
    </footer>
  );
}

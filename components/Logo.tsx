import Link from "next/link";
import { GiWheat } from "react-icons/gi";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="KrishiHaat home">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-content shadow-sm ring-2 ring-accent/60">
        <GiWheat className="h-5 w-5" />
      </span>
      <span className={`font-[family-name:var(--font-display)] text-2xl font-bold leading-none tracking-tight ${light ? "text-white" : ""}`}>
        Krishi<span className="text-primary">Haat</span>
      </span>
    </Link>
  );
}

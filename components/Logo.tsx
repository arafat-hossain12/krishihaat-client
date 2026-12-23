import Link from "next/link";
import { GiWheat } from "react-icons/gi";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2 font-extrabold tracking-tight" aria-label="KrishiHaat home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-content">
        <GiWheat className="h-5 w-5" />
      </span>
      <span className={`text-xl ${light ? "text-white" : ""}`}>
        Krishi<span className="text-primary">Haat</span>
      </span>
    </Link>
  );
}

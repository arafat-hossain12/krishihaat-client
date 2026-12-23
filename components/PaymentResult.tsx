import Link from "next/link";

export default function PaymentResult({ tone, title, text, actions }: { tone: "success" | "warning" | "error"; title: string; text: string; actions: { href: string; label: string; primary?: boolean }[] }) {
  const color = { success: "text-success", warning: "text-warning", error: "text-error" }[tone];
  return (
    <div className="container-page grid min-h-[60vh] place-items-center py-16">
      <div className="w-full max-w-md rounded-box border border-base-300 bg-base-100 p-8 text-center shadow-lg">
        <p className={`text-5xl ${color}`}>{tone === "success" ? "✓" : tone === "warning" ? "!" : "✕"}</p>
        <h1 className="mt-3 text-2xl font-extrabold">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed opacity-75">{text}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {actions.map((a) => <Link key={a.href} href={a.href} className={`btn ${a.primary ? "btn-primary" : "btn-outline"}`}>{a.label}</Link>)}
        </div>
      </div>
    </div>
  );
}

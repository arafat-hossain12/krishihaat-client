import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page grid min-h-[60vh] place-items-center py-16">
      <div className="text-center">
        <svg viewBox="0 0 200 120" className="mx-auto h-40 w-64" role="img" aria-label="Empty farm field with a scarecrow">
          <rect x="0" y="85" width="200" height="35" rx="6" fill="var(--color-base-300)" />
          {[20, 55, 90, 125, 160].map((x) => (
            <g key={x} stroke="var(--color-primary)" strokeWidth="3" strokeLinecap="round" fill="none">
              <path d={`M${x} 105 V88`} /><path d={`M${x} 95 q-8 -2 -9 -10`} /><path d={`M${x} 95 q8 -2 9 -10`} />
            </g>
          ))}
          <path d="M100 85 V35 M75 50 H125" stroke="var(--color-accent)" strokeWidth="5" strokeLinecap="round" />
          <circle cx="100" cy="28" r="10" fill="var(--color-accent)" />
          <path d="M88 22 H112 L100 8 Z" fill="var(--color-secondary)" />
        </svg>
        <p className="mt-2 text-7xl font-extrabold text-primary">404</p>
        <h1 className="mt-2 text-2xl font-bold">Page not found</h1>
        <p className="mt-2 opacity-70">This field is empty. The page you are looking for does not exist.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="btn btn-primary">Back to Home</Link>
          <Link href="/batches" className="btn btn-outline">Browse harvests</Link>
        </div>
      </div>
    </div>
  );
}

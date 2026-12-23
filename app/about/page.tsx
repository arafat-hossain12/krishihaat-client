import Link from "next/link";
import { FiShield, FiHeart, FiTrendingUp } from "react-icons/fi";

export const metadata = { title: "About" };

const values = [
  { icon: FiShield, title: "Verified farmers", text: "Every operator is checked by an admin before they can list a batch." },
  { icon: FiHeart, title: "Fair for farmers", text: "Pre-orders give farmers a guaranteed buyer and a fair price before harvest." },
  { icon: FiTrendingUp, title: "No overselling", text: "Stock is reduced atomically after payment, so you never pay for kilograms that are gone." },
];

export default function AboutPage() {
  return (
    <div className="container-page py-14">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight">About KrishiHaat</h1>
        <p className="mt-4 text-lg leading-relaxed opacity-75">
          KrishiHaat connects farmer groups with buyers through harvest pre-orders. Farmers list an upcoming harvest, buyers reserve kilograms and pay online, and the farmer picks and delivers when the crop is ready. Less waste, fewer middlemen, fresher food.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {values.map((v) => (
          <div key={v.title} className="rounded-box border border-base-300 bg-base-100 p-6">
            <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><v.icon className="h-6 w-6" /></span>
            <h2 className="text-lg font-bold">{v.title}</h2>
            <p className="mt-2 text-sm leading-relaxed opacity-70">{v.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 text-center">
        <Link href="/batches" className="btn btn-primary">Browse harvests</Link>
      </div>
    </div>
  );
}

import { FiClock } from "react-icons/fi";

export default function VerifyNotice() {
  return (
    <div className="mb-6 flex items-start gap-3 rounded-box border border-warning/40 bg-warning/10 p-4 text-sm">
      <FiClock className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
      <p><b>Waiting for admin verification.</b> You can browse your dashboard, but you cannot create or edit batches until an admin verifies your farm.</p>
    </div>
  );
}

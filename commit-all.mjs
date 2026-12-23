// Creates one meaningful git commit per feature. Run: node commit-all.mjs
// Files that have no changes (already committed) are skipped.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const run = (cmd, args, opts = {}) => spawnSync(cmd, args, { encoding: "utf8", ...opts });

run("git", ["branch", "-M", "main"]);

const steps = [
  [[".gitignore", "package.json", "package-lock.json", "tsconfig.json", "next.config.ts", "postcss.config.mjs"], "chore: initialize Next.js project with Tailwind and DaisyUI"],
  [["app/globals.css", "app/icon.svg", "public/crops"], "style: add KrishiHaat light and dark themes"],
  [["lib/types.ts", "lib/constants.ts", "lib/utils.ts", "lib/useFetch.ts"], "feat: add shared types, constants, helpers and data hook"],
  [["lib/api.ts", "lib/auth.ts", "lib/auth-client.ts", "app/api"], "feat: setup BetterAuth, token endpoint and API client"],
  [["components/AuthProvider.tsx", "components/RequireAuth.tsx"], "feat: add auth context and role-aware route protection"],
  [["components/Logo.tsx", "components/ThemeToggle.tsx", "components/Navbar.tsx", "components/Footer.tsx"], "feat: add responsive navbar with profile dropdown and footer"],
  [["components/ui.tsx", "components/ConfirmModal.tsx", "components/SafeImg.tsx"], "feat: add shared UI pieces and confirmation modal"],
  [["app/layout.tsx", "app/loading.tsx", "app/error.tsx", "app/not-found.tsx", "app/dashboard/loading.tsx", "app/batches/loading.tsx"], "feat: add root layout, loading, error and not-found pages"],
  [["components/AuthShell.tsx", "components/GoogleButton.tsx", "app/login"], "feat: add login page with email and Google sign-in"],
  [["app/register"], "feat: add registration for buyers and operators"],
  [["components/BatchCard.tsx", "components/home/Hero.tsx", "components/home/LatestBatches.tsx"], "feat: add home hero and latest batches section"],
  [["components/home/HowItWorks.tsx", "components/home/SeasonCalendar.tsx", "app/page.tsx"], "feat: add how-it-works and harvest calendar sections"],
  [["app/batches/page.tsx", "app/batches/BatchesClient.tsx"], "feat: add batches page with URL-based search, filter, sort and pagination"],
  [["components/OrderPanel.tsx", "app/batches/[id]"], "feat: add batch details page and pre-order panel"],
  [["components/PaymentResult.tsx", "app/payment"], "feat: add SSLCommerz success, fail and cancel pages"],
  [["components/DashboardShell.tsx", "components/DashHeader.tsx", "app/dashboard/layout.tsx", "app/dashboard/page.tsx", "app/dashboard/user/layout.tsx", "app/dashboard/operator/layout.tsx", "app/dashboard/admin/layout.tsx"], "feat: add dashboard shell and role guards"],
  [["app/dashboard/user"], "feat: add buyer dashboard with orders and payments"],
  [["components/BatchForm.tsx", "components/VerifyNotice.tsx", "app/dashboard/operator/page.tsx", "app/dashboard/operator/add-batch"], "feat: add operator overview and add-batch form"],
  [["app/dashboard/operator/my-batches"], "feat: add operator batch management, orders and status flow"],
  [["app/dashboard/admin/page.tsx"], "feat: add admin overview with aggregation charts"],
  [["app/dashboard/admin/crops"], "feat: add admin crop management"],
  [["app/dashboard/admin/users", "app/dashboard/admin/batches", "app/dashboard/admin/transactions"], "feat: add admin users, batches and transactions pages"],
  [["app/dashboard/profile"], "feat: add profile page"],
  [["app/ai"], "feat: add Gemini AI assistant page"],
  [["app/about"], "feat: add about page"],
  [[".env.example", "README.md"], "docs: add README and environment variable example"],
];

let made = 0;
for (const [files, message] of steps) {
  const present = files.filter((f) => existsSync(f));
  if (!present.length) continue;
  const status = run("git", ["status", "--porcelain", "--", ...present]).stdout.trim();
  if (!status) continue;
  run("git", ["add", ...present]);
  const res = run("git", ["commit", "-m", message]);
  if (res.status === 0) {
    made++;
    console.log("committed:", message);
  } else {
    console.log("FAILED:", message, "\n", res.stderr || res.stdout);
  }
}
console.log(`\nDone. ${made} commit(s) created.`);
console.log(run("git", ["rev-list", "--count", "HEAD"]).stdout.trim() + " commits in total.");

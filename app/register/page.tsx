"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiEye, FiEyeOff } from "react-icons/fi";
import AuthShell from "@/components/AuthShell";
import GoogleButton from "@/components/GoogleButton";
import { useAuth } from "@/components/AuthProvider";
import { authClient } from "@/lib/auth-client";
import { DISTRICTS } from "@/lib/constants";
import { dashboardFor, isBdPhone, isEmail, isHttpUrl, passwordProblem } from "@/lib/utils";

type Form = { name: string; email: string; password: string; phone: string; district: string; farmName: string; image: string };

function validate(f: Form, role: "user" | "operator") {
  const e: Partial<Record<keyof Form, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name";
  if (!isEmail(f.email.trim())) e.email = "Please enter a valid email address";
  const pw = passwordProblem(f.password);
  if (pw) e.password = pw;
  if (!isBdPhone(f.phone)) e.phone = "Enter a valid Bangladeshi mobile number, e.g. 01712345678";
  if (!f.district) e.district = "Please choose your district";
  if (role === "operator" && f.farmName.trim().length < 3) e.farmName = "Farm / group name is required";
  if (f.image.trim() && !isHttpUrl(f.image.trim())) e.image = "Photo must be a valid link (https://...)";
  return e;
}

export default function RegisterPage() {
  const router = useRouter();
  const { status, me } = useAuth();
  const [role, setRole] = useState<"user" | "operator">("user");
  const [form, setForm] = useState<Form>({ name: "", email: "", password: "", phone: "", district: "", farmName: "", image: "" });
  const [errs, setErrs] = useState<Partial<Record<keyof Form, string>>>({});
  const [touched, setTouched] = useState(false);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (status === "authenticated" && me) router.replace(dashboardFor(me.role));
  }, [status, me, router]);

  const update = (next: Form, r = role) => {
    setForm(next);
    if (touched) setErrs(validate(next, r));
  };
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => update({ ...form, [k]: e.target.value });
  const pickRole = (r: "user" | "operator") => { setRole(r); if (touched) setErrs(validate(form, r)); };
  const Err = ({ k }: { k: keyof Form }) => (errs[k] ? <span className="mt-1 block text-xs text-error">{errs[k]}</span> : null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const found = validate(form, role);
    setErrs(found);
    if (Object.keys(found).length) return void toast.error("Please fix the highlighted fields");

    setBusy(true);
    const { error } = await authClient.signUp.email({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      image: form.image.trim() || undefined,
      role,
      phone: form.phone.replace(/[\s-]/g, ""),
      district: form.district,
      farmName: role === "operator" ? form.farmName.trim() : "",
    });
    setBusy(false);
    if (error) return void toast.error(error.message || "Registration failed. Please try again.");
    toast.success(role === "operator" ? "Account created. An admin will verify your farm soon." : "Account created. Welcome to KrishiHaat!");
  };

  const inp = (k: keyof Form) => `input input-bordered w-full ${errs[k] ? "input-error" : ""}`;
  const sel = (k: keyof Form) => `select select-bordered w-full ${errs[k] ? "select-error" : ""}`;

  return (
    <AuthShell title="Create your account" subtitle="Buy fresh harvests, or sell yours as a farmer group">
      <div role="tablist" className="tabs tabs-box mb-5">
        <button type="button" role="tab" className={`tab flex-1 ${role === "user" ? "tab-active" : ""}`} onClick={() => pickRole("user")}>User (Buyer)</button>
        <button type="button" role="tab" className={`tab flex-1 ${role === "operator" ? "tab-active" : ""}`} onClick={() => pickRole("operator")}>Operator (Farmer group)</button>
      </div>

      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Full name</span>
          <input className={inp("name")} value={form.name} onChange={set("name")} autoComplete="name" /><Err k="name" /></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Email</span>
          <input type="email" className={inp("email")} value={form.email} onChange={set("email")} autoComplete="email" /><Err k="email" /></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Password</span>
          <div className="relative">
            <input type={show ? "text" : "password"} className={`${inp("password")} pr-11`} placeholder="Upper + lower case, 6+ characters" value={form.password} onChange={set("password")} autoComplete="new-password" />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100" aria-label={show ? "Hide password" : "Show password"}>
              {show ? <FiEyeOff /> : <FiEye />}
            </button>
          </div><Err k="password" /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="mb-1 block text-sm font-semibold">Phone</span>
            <input className={inp("phone")} placeholder="01712345678" value={form.phone} onChange={set("phone")} autoComplete="tel" /><Err k="phone" /></label>
          <label className="block"><span className="mb-1 block text-sm font-semibold">District</span>
            <select className={sel("district")} value={form.district} onChange={set("district")}>
              <option value="">Choose district</option>
              {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
            </select><Err k="district" /></label>
        </div>
        {role === "operator" && (
          <label className="block"><span className="mb-1 block text-sm font-semibold">Farm / Group name</span>
            <input className={inp("farmName")} placeholder="e.g. Barind Mango Growers" value={form.farmName} onChange={set("farmName")} /><Err k="farmName" />
            <span className="mt-1 block text-xs opacity-60">Operators must be verified by an admin before listing batches.</span></label>
        )}
        <label className="block"><span className="mb-1 block text-sm font-semibold">Photo link <span className="font-normal opacity-60">(optional)</span></span>
          <input className={inp("image")} placeholder="https://..." value={form.image} onChange={set("image")} /><Err k="image" /></label>

        <button type="submit" className="btn btn-primary w-full" disabled={busy}>
          {busy && <span className="loading loading-spinner loading-sm" />} Create account
        </button>
      </form>
      {role === "user" && (
        <>
          <div className="divider my-5 text-xs">OR</div>
          <GoogleButton next="/dashboard" label="Sign up with Google" />
        </>
      )}
      <p className="mt-6 text-center text-sm">
        Already have an account? <Link href="/login" className="font-bold text-primary hover:underline">Login</Link>
      </p>
    </AuthShell>
  );
}

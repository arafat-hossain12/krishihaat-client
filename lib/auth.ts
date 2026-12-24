import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const clean = (v?: string) => (v ?? "").trim().replace(/^["']|["']$/g, "");
const client = new MongoClient(clean(process.env.MONGODB_URI));
const db = client.db(clean(process.env.MONGODB_DB) || "krishihaat");

export const auth = betterAuth({
  database: mongodbAdapter(db),
  secret: clean(process.env.BETTER_AUTH_SECRET),
  baseURL: clean(process.env.BETTER_AUTH_URL),
  // The production domain (BETTER_AUTH_URL) and localhost are trusted origins.
  trustedOrigins: [clean(process.env.BETTER_AUTH_URL), "http://localhost:3000"].filter(Boolean) as string[],
  rateLimit: {
    enabled: true,
    window: 60,
    max: 300,
    customRules: {
      "/sign-in/email": { window: 60, max: 60 },
      "/sign-up/email": { window: 60, max: 60 },
    },
  },
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  account: { accountLinking: { enabled: true, trustedProviders: ["google"], requireLocalEmailVerified: false } },
  socialProviders: {
    google: {
      clientId: clean(process.env.GOOGLE_CLIENT_ID),
      clientSecret: clean(process.env.GOOGLE_CLIENT_SECRET),
    },
  },
  user: {
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "user", input: true },
      phone: { type: "string", required: false, defaultValue: "" },
      district: { type: "string", required: false, defaultValue: "" },
      address: { type: "string", required: false, defaultValue: "" },
      farmName: { type: "string", required: false, defaultValue: "" },
      isVerified: { type: "boolean", required: false, defaultValue: false, input: false },
    },
  },
  databaseHooks: {
    user: {
      create: {
        // Buyers and operators can self-register. Nobody can register as admin,
        // and nobody can mark themselves verified. Google sign-ups become buyers.
        before: async (user) => {
          const u = user as { role?: string; farmName?: string };
          const role = u.role === "operator" ? "operator" : "user";
          if (role === "operator" && !(u.farmName || "").trim()) {
            throw new APIError("BAD_REQUEST", { message: "Farm / group name is required for operators" });
          }
          return { data: { ...user, role, isVerified: false } };
        },
      },
    },
  },
});

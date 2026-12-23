import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db(process.env.MONGODB_DB || "krishihaat");

export const auth = betterAuth({
  database: mongodbAdapter(db),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  // The production domain (BETTER_AUTH_URL) and localhost are trusted origins.
  trustedOrigins: [process.env.BETTER_AUTH_URL, "http://localhost:3000"].filter(Boolean) as string[],
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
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

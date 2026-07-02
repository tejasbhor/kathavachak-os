import { db } from "@KathavachakOS/db";
import * as schema from "@KathavachakOS/db/schema/auth";
import { env } from "@KathavachakOS/env/server";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { eq } from "drizzle-orm";

export * from "./roles";
export * from "./permissions";
export * from "./guards";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: schema,
  }),
  trustedOrigins: [env.CORS_ORIGIN],
  emailAndPassword: {
    enabled: true,
    disableSignUp: process.env.ALLOW_SEEDING === "true" ? false : true, // Disables sign up except during seeding
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false, // Bypass API input validation; role is set dynamically in databaseHooks
        input: false, // Block client-side edits
      },
      status: {
        type: "string",
        required: true,
        defaultValue: "active",
        input: false, // Block client-side edits
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const role = process.env.ALLOW_SEEDING === "true" ? "SUPER_ADMIN" : "CONTENT_WRITER";
          return {
            data: {
              ...user,
              role,
            },
          };
        },
      },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      // 1. Extra security guard: block requests to sign-up API (except during seeding)
      if (ctx.path.startsWith("/sign-up") && process.env.ALLOW_SEEDING !== "true") {
        throw new APIError("BAD_REQUEST", {
          message: "Registration is disabled on this platform.",
        });
      }

      // 2. Block sign-in for inactive/suspended users
      if (ctx.path === "/sign-in/email") {
        const { email } = ctx.body || {};
        if (email) {
          const [userRecord] = await db
            .select({ status: schema.user.status })
            .from(schema.user)
            .where(eq(schema.user.email, email))
            .limit(1);

          if (userRecord && userRecord.status !== "active") {
            throw new APIError("UNAUTHORIZED", {
              message: "Your account is not active. Please contact support.",
            });
          }
        }
      }
    }),
  },
  plugins: [nextCookies()],
});

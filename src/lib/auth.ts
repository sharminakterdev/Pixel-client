
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

const mongoClient = new MongoClient(process.env.MONGODB_URI!);

const db = mongoClient.db();

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client: mongoClient,
  }),

trustedOrigins: [
  "http://localhost:3000",
  "https://pixel-client-one.vercel.app",
  "https://*.vercel.app",
],
  socialProviders:
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          },
        }
      : {},

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;

      const password = ctx.body?.password;
      const image = ctx.body?.image;

      if (
        typeof password !== "string" ||
        password.length < 6 ||
        !/[A-Z]/.test(password) ||
        !/[a-z]/.test(password)
      ) {
        throw new APIError("BAD_REQUEST", {
          message:
            "Password must be at least 6 characters and contain uppercase and lowercase letters.",
        });
      }

      if (typeof image !== "string" || !image.trim()) {
        throw new APIError("BAD_REQUEST", {
          message: "A profile photo URL is required.",
        });
      }

      try {
        const imageUrl = new URL(image);

        if (
          imageUrl.protocol !== "http:" &&
          imageUrl.protocol !== "https:"
        ) {
          throw new Error("Unsupported image URL protocol.");
        }
      } catch {
        throw new APIError("BAD_REQUEST", {
          message: "Enter a valid profile photo URL.",
        });
      }
    }),
  },

  user: {
    additionalFields: {
      role: {
        type: ["admin", "seller", "buyer"],
        required: false,
        defaultValue: "buyer",
        input: false,
      },

      status: {
        type: ["active", "suspended"],
        required: false,
        defaultValue: "active",
        input: false,
      },
    },
  },
});

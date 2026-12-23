
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

const mongoClient = new MongoClient(process.env.MONGODB_URI!);

const db = mongoClient.db();

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client: mongoClient,
  }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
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

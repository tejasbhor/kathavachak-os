import dotenv from "dotenv";

// Load environment variables from the local apps/web/.env file
dotenv.config();

// Set flag synchronously BEFORE any other modules are dynamically imported
process.env.ALLOW_SEEDING = "true";

async function main() {
  // Dynamic imports bypass ESM import hoisting, ensuring ALLOW_SEEDING is set first
  const { eq } = await import("drizzle-orm");
  const { db } = await import("@KathavachakOS/db");
  const { user } = await import("@KathavachakOS/db/schema/auth");
  const { auth } = await import("@KathavachakOS/auth");

  console.log("🌱 Starting database seeding...");

  const email = process.env.SEED_SUPER_ADMIN_EMAIL;
  const password = process.env.SEED_SUPER_ADMIN_PASSWORD;
  const name = process.env.SEED_SUPER_ADMIN_NAME || "Super Admin";

  if (!email || !password) {
    console.error(
      "❌ Error: SEED_SUPER_ADMIN_EMAIL and SEED_SUPER_ADMIN_PASSWORD must be defined in your .env file."
    );
    process.exit(1);
  }

  // 1. Check if user already exists
  const existingUser = await db.query.user.findFirst({
    where: eq(user.email, email),
  });

  if (existingUser) {
    console.log(`ℹ️ User ${email} already exists in the database.`);

    // Elevate to SUPER_ADMIN just in case
    await db
      .update(user)
      .set({ role: "SUPER_ADMIN", status: "active" })
      .where(eq(user.email, email));

    console.log("✅ Ensured user role is SUPER_ADMIN and status is active.");
    return;
  }

  console.log(`👤 Creating user: ${name} (${email})...`);

  // 2. Programmatically invoke Better Auth to create the user and hash the credentials correctly.
  // We use signUpEmail programmatically on the server because it handles password hashing and
  // relational credentials setup, bypassing route-level HTTP middlewares.
  const result = await auth.api.signUpEmail({
    body: {
      email,
      password,
      name,
    },
  });

  if (!result) {
    throw new Error("Failed to register user credentials via Better Auth.");
  }

  // 3. Elevate the user's role to SUPER_ADMIN on the global identity table
  await db
    .update(user)
    .set({ role: "SUPER_ADMIN", status: "active" })
    .where(eq(user.email, email));

  console.log("🎉 Super Admin bootstrapped and activated successfully!");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ Seed script failed:", err);
    process.exit(1);
  });

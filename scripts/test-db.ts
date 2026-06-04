import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Testing database connection...");

  try {
    // Test connection
    await prisma.$connect();
    console.log("✅ Database connected successfully!");

    // Test query - count system ItemTypes
    const systemTypesCount = await prisma.itemType.count({
      where: { isSystem: true },
    });
    console.log(`📊 System ItemTypes count: ${systemTypesCount}`);

    // List all ItemTypes
    const allTypes = await prisma.itemType.findMany();
    console.log("\n📦 All ItemTypes:");
    for (const type of allTypes) {
      console.log(`  - ${type.name} (${type.icon || "no icon"}) ${type.isSystem ? "[SYSTEM]" : "[CUSTOM]"}`);
    }

    // Test tables exist
    const tables = ["User", "Account", "Session", "Item", "ItemType", "Collection", "Tag", "ItemTag", "VerificationToken"];
    console.log("\n🗄️  Tables to verify:");
    for (const table of tables) {
      const count = await (prisma as any)[table.toLowerCase()].count();
      console.log(`  - ${table}: ${count} records`);
    }

  } catch (error) {
    console.error("❌ Database error:", error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
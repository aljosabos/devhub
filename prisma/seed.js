require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  min: 1,
});

const prisma = new PrismaClient({ adapter });

const SYSTEM_ITEM_TYPES = [
  { name: "Snippet", icon: "</>", color: "#3b82f6", isSystem: true },
  { name: "Prompt", icon: "🤖", color: "#8b5cf6", isSystem: true },
  { name: "Note", icon: "📝", color: "#10b981", isSystem: true },
  { name: "Command", icon: "$_", color: "#f59e0b", isSystem: true },
  { name: "File", icon: "📎", color: "#6b7280", isSystem: true },
  { name: "Image", icon: "🖼️", color: "#ec4899", isSystem: true },
  { name: "URL", icon: "🔗", color: "#06b6d4", isSystem: true },
];

async function main() {
  console.log("Seeding database...");

  // Clear existing system types first to avoid duplicates
  console.log("Clearing existing system ItemTypes...");
  await prisma.itemType.deleteMany({
    where: { isSystem: true },
  });

  // Seed system ItemTypes
  await prisma.itemType.createMany({
    data: SYSTEM_ITEM_TYPES,
  });

  console.log(`✅ Created ${SYSTEM_ITEM_TYPES.length} system ItemTypes!`);

  // Verify
  const count = await prisma.itemType.count({
    where: { isSystem: true },
  });
  console.log(`📊 Total system ItemTypes in DB: ${count}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
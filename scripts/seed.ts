// Firebase Seed Script
// Run with: npx tsx scripts/seed.ts
// Make sure to set your Firebase credentials in .env.local first

import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, Timestamp } from "firebase/firestore";
import { demoCategories, demoProducts } from "../src/lib/firebase/seed-data";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

async function seed() {
  console.log("🌱 Starting database seed...\n");

  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);

  // Seed categories
  console.log("📂 Seeding categories...");
  const categoryIdMap: Record<string, string> = {};

  for (const category of demoCategories) {
    const docRef = await addDoc(collection(db, "categories"), {
      ...category,
      createdAt: Timestamp.now(),
    });
    categoryIdMap[category.slug] = docRef.id;
    console.log(`  ✅ ${category.name} (${docRef.id})`);
  }

  // Seed products
  console.log("\n🍕 Seeding products...");
  for (const product of demoProducts) {
    const categoryId = categoryIdMap[product.categoryId] || product.categoryId;
    const docRef = await addDoc(collection(db, "products"), {
      ...product,
      categoryId,
      createdAt: Timestamp.now(),
    });
    console.log(`  ✅ ${product.name} (${docRef.id})`);
  }

  console.log("\n🎉 Seed completed successfully!");
  console.log(`   ${demoCategories.length} categories`);
  console.log(`   ${demoProducts.length} products`);
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Seed failed:", error);
  process.exit(1);
});

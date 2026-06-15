import { createFileStore } from "../repositories/file-store.js";

await createFileStore().resetFromSeed();
console.log("Reset data/dev.json from data/seed.json");

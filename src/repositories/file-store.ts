import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { DataSetSchema, type DataSet } from "../domain/schemas.js";
import { createDataValidationError } from "../domain/errors.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "../..");

export type FileStoreOptions = {
  dataPath?: string;
  seedPath?: string;
};

export type DataStore = {
  load: () => Promise<DataSet>;
  save: (data: DataSet) => Promise<void>;
  resetFromSeed: () => Promise<void>;
};

const parseDataFile = (raw: string, description: string): DataSet => {
  const parsedJson = JSON.parse(raw) as unknown;
  const result = DataSetSchema.safeParse(parsedJson);

  if (!result.success) {
    throw createDataValidationError(description, result.error);
  }

  return result.data;
};

export function createFileStore(options: FileStoreOptions = {}): DataStore {
  const dataPath = options.dataPath ?? path.join(projectRoot, "data", "dev.json");
  const seedPath = options.seedPath ?? path.join(projectRoot, "data", "seed.json");

  const load = async (): Promise<DataSet> => {
    const raw = await fs.readFile(dataPath, "utf8");
    return parseDataFile(raw, `Invalid data file: ${dataPath}`);
  };

  const save = async (data: DataSet): Promise<void> => {
    const result = DataSetSchema.safeParse(data);

    if (!result.success) {
      throw createDataValidationError("Refusing to save invalid data", result.error);
    }

    await fs.mkdir(path.dirname(dataPath), { recursive: true });
    await fs.writeFile(dataPath, `${JSON.stringify(result.data, null, 2)}\n`, "utf8");
  };

  const resetFromSeed = async (): Promise<void> => {
    const raw = await fs.readFile(seedPath, "utf8");
    const data = parseDataFile(raw, `Invalid seed file: ${seedPath}`);
    await save(data);
  };

  return {
    load,
    save,
    resetFromSeed
  };
}

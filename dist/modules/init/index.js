import {
  createContractFolders,
  ensureContractDirectory,
  ensureMissingSourceFiles
} from "../../chunk-SPGABHL5.js";
import {
  readConfigFile
} from "../../chunk-X5PBEAY4.js";

// src/modules/init/index.ts
async function initContractStructure({ contracts }) {
  await ensureContractDirectory();
  await createContractFolders();
  await ensureMissingSourceFiles(contracts);
  console.log("\u2705 Contract structure initialized.");
}
async function runCommand({ ensureSources = false } = {}) {
  const config = await readConfigFile();
  if (ensureSources) {
    return await ensureMissingSourceFiles(config.contracts);
  }
  await initContractStructure({ contracts: config.contracts });
}
export {
  runCommand
};

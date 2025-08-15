import {
  fetchAndSaveExternalContract,
  fetchExternalConfig
} from "../../chunk-BF7BNHKI.js";
import {
  readConfigFile
} from "../../chunk-X5PBEAY4.js";

// src/modules/sync/index.ts
async function synchronizeExternalContracts(externalSources) {
  await Promise.all(
    externalSources.map(async (source) => {
      console.log(`\u{1F517} Synchronizing external contracts from: ${source}`);
      const externalConfig = await fetchExternalConfig(source);
      for (const contract of externalConfig.contracts) {
        fetchAndSaveExternalContract(contract, source);
      }
    })
  ).then(() => {
    console.log("\u2705 All external contracts synchronized successfully.");
  });
}
async function runCommand() {
  const config = await readConfigFile();
  await synchronizeExternalContracts(config.externalSources);
}
export {
  runCommand
};

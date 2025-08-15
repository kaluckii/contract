import {
  bundleDeclarationContract,
  bundleRuntimeContract
} from "../../chunk-ZKMPEDVQ.js";
import "../../chunk-SL6R7L5E.js";
import {
  readConfigFile
} from "../../chunk-X5PBEAY4.js";

// src/modules/build/index.ts
async function buildContract(config, contract) {
  console.log("\u{1F517} Building contract:", contract.name);
  if (contract.emit) {
    await bundleRuntimeContract(config, contract);
  } else await bundleDeclarationContract(config, contract);
}
async function runCommand() {
  const config = await readConfigFile();
  await Promise.all(
    config.contracts.map(async (contract) => {
      await buildContract(config, contract);
    })
  );
}
export {
  runCommand
};

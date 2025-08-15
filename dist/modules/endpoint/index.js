import {
  askWhereToWriteEndpoint
} from "../../chunk-PLSI4M6Q.js";
import {
  endpointsTemplate,
  indexTemplate,
  repositoryTemplate
} from "../../chunk-CLGY6OSC.js";
import {
  readConfigFile
} from "../../chunk-X5PBEAY4.js";

// src/modules/endpoint/index.ts
import fs from "fs-extra";
async function writeDefaultContractEndpoint(config) {
  const endpointDirectoryPath = await askWhereToWriteEndpoint();
  fs.ensureDirSync(endpointDirectoryPath);
  const indexFilePath = `${endpointDirectoryPath}/index.ts`;
  const endpointsFilePath = `${endpointDirectoryPath}/contract.endpoints.ts`;
  const repositoryFilePath = `${endpointDirectoryPath}/contract.repository.ts`;
  fs.writeFileSync(indexFilePath, indexTemplate);
  fs.writeFileSync(endpointsFilePath, endpointsTemplate(config.appName));
  fs.writeFileSync(repositoryFilePath, repositoryTemplate);
  console.log(`\u2705 Default contract endpoint written to ${endpointsFilePath}`);
}
async function runCommand() {
  const config = await readConfigFile();
  await writeDefaultContractEndpoint(config);
}
export {
  runCommand
};

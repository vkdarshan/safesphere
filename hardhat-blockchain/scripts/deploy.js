const hre = require("hardhat");
const fs = require("fs");

async function main() {
  const socialPlatform = await hre.ethers.deployContract("SocialPlatform");
  await socialPlatform.waitForDeployment();

  console.log(`Contract deployed to: ${socialPlatform.target}`);
  
  const contractInfo = {
    address: socialPlatform.target,
    abi: JSON.parse(socialPlatform.interface.formatJson())
  };
  
  fs.writeFileSync(
    "./src/contract-info.json", 
    JSON.stringify(contractInfo, null, 2)
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
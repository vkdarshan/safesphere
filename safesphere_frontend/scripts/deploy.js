// This is the final, combined deploy-and-add-post script.
const hre = require("hardhat");
const fs = require("fs");

async function main() {
  // 1. DEPLOY THE CONTRACT
  console.log("Deploying the SocialPlatform contract...");
  const socialPlatform = await hre.ethers.deployContract("SocialPlatform");
  await socialPlatform.waitForDeployment();
  console.log(`✅ Contract deployed successfully to: ${socialPlatform.target}`);

  // 2. ADD THE FIRST POST
  const postContent = "This is the first post on the local blockchain!";
  console.log(`\nAdding the first post with content: "${postContent}"`);
  const tx = await socialPlatform.commitPost(postContent);
  
  // Wait for the transaction to be mined
  await tx.wait();
  console.log("✅ First post added successfully!");

  // 3. SAVE THE CONTRACT INFO FOR THE REACT APP
  const contractInfo = {
    address: socialPlatform.target,
    abi: JSON.parse(socialPlatform.interface.formatJson())
  };
  
  fs.writeFileSync(
    "./src/contract-info.json", 
    JSON.stringify(contractInfo, null, 2)
  );
  console.log("\n✅ Contract info saved for the frontend.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
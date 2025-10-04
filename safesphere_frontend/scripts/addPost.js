const hre = require("hardhat");
const fs = require("fs");

async function main() {
  // Read the contract information from the file created by deploy.js
  const contractInfo = JSON.parse(fs.readFileSync("./src/contract-info.json", "utf8"));
  const contractAddress = contractInfo.address;
  const contractAbi = contractInfo.abi;

  // Get the first default account from Hardhat to be the author
  const [signer] = await hre.ethers.getSigners();
  
  // Connect to the deployed contract
  const socialPlatform = new hre.ethers.Contract(contractAddress, contractAbi, signer);

  console.log("Connecting to contract at:", socialPlatform.target);
  
  const postContent = "This is my first post on the new local blockchain!";
  console.log(Adding a new post with content: "");
  
  // Call the 'commitPost' function on the smart contract
  const tx = await socialPlatform.commitPost(postContent);
  
  // Wait for the transaction to be confirmed on the blockchain
  await tx.wait();
  
  console.log("? Post added successfully!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

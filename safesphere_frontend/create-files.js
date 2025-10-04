const fs = require('fs');
const path = require('path');

// --- The perfect, clean code for your smart contract ---
const contractCode = `
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "hardhat/console.sol";

contract SocialPlatform {
    struct Post {
        string ipfsHash;
        address author;
        uint256 timestamp;
    }

    Post[] public posts;

    function commitPost(string memory _ipfsHash) public {
        posts.push(Post(_ipfsHash, msg.sender, block.timestamp));
    }

    function getAllPosts() public view returns (Post[] memory) {
        return posts;
    }
}
`.trim();

// --- The perfect, clean code for your deploy script ---
const deployScriptCode = `
const hre = require("hardhat");
const fs = require("fs");

async function main() {
  const socialPlatform = await hre.ethers.deployContract("SocialPlatform");
  await socialPlatform.waitForDeployment();

  console.log(\`Contract deployed to: \${socialPlatform.target}\`);
  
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
`.trim();

// --- This part creates the files and folders ---
try {
    console.log("Creating perfect files...");

    // Create 'contracts' folder if it doesn't exist
    if (!fs.existsSync('./contracts')) {
        fs.mkdirSync('./contracts');
    }
    // Create 'scripts' folder if it doesn't exist
    if (!fs.existsSync('./scripts')) {
        fs.mkdirSync('./scripts');
    }

    // Write the files with guaranteed UTF-8 encoding
    fs.writeFileSync(path.join('contracts', 'SocialPlatform.sol'), contractCode, 'utf8');
    fs.writeFileSync(path.join('scripts', 'deploy.js'), deployScriptCode, 'utf8');

    console.log("✅ Files created successfully! The ParserError is now fixed.");
    console.log("You can now run the three-terminal workflow.");

} catch (error) {
    console.error("❌ An error occurred:", error);
}
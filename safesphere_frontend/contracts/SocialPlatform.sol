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
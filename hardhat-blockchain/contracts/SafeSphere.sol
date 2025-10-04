// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// This is an optional import that allows you to print messages to the Hardhat console for debugging.
import "hardhat/console.sol";

contract SafeSpherePosts {
    // This 'struct' defines the data structure for a single post.
    // It's like a blueprint for what information each post will contain.
    struct Post {
        address author;      // The wallet address of the person who created the post.
        string contentHash;  // The IPFS hash (the unique location of the post's text content).
        uint256 timestamp;   // The time the post was created, as a Unix timestamp.
    }

    // This is a public variable that acts as a simple counter for all posts.
    uint256 public postCount;

    // This is the main data storage for your contract. It's a "mapping", which is like a
    // dictionary or hash map. It connects a post ID number (a uint256) to its corresponding Post object.
    mapping(uint256 => Post) public posts;

    // An "event" is like a public announcement or a receipt that is permanently logged
    // on the blockchain. Your frontend application can listen for these events.
    event PostCreated(
        uint256 id,
        address indexed author, // 'indexed' makes it easier to search for posts by a specific author.
        string contentHash,
        uint256 timestamp
    );

    // This is the function that your React app will call. 'public' means anyone can call it.
    function createPost(string memory _contentHash) public {
        // 1. Increment the total post counter.
        postCount++;
        
        // 2. Create a new Post object in storage.
        //    'msg.sender' is a special variable that always refers to the wallet address that called the function.
        //    'block.timestamp' is a special variable that gives the current time of the block.
        posts[postCount] = Post(msg.sender, _contentHash, block.timestamp);
        
        // 3. (Optional) Print a message to your local Hardhat node's console for debugging.
        console.log("New post created by %s with IPFS hash: %s", msg.sender, _contentHash);
        
        // 4. Emit the public 'PostCreated' event so the outside world knows what happened.
        emit PostCreated(postCount, msg.sender, _contentHash, block.timestamp);
    }
}
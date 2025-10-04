// src/BlockchainFeed.js
// This is the final version with the CORRECT ethers.js v6 syntax.

import React, { useState, useEffect } from 'react';
// --- THIS IS THE FIX ---
// We import JsonRpcProvider directly from ethers, not from ethers.providers
import { ethers, JsonRpcProvider } from 'ethers';

// This file is created automatically when you deploy.
import contractInfo from './contract-info.json'; 

const localRpcUrl = "http://127.0.0.1:8545/";

function BlockchainFeed() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // This check prevents the app from crashing if the file doesn't exist yet
    const contractAddress = contractInfo?.address;
    const contractAbi = contractInfo?.abi;

    useEffect(() => {
        // Do not try to fetch if the contract details are missing
        if (!contractAddress || !contractAbi) {
            setError("Deployment info not found. Please deploy your contract by running 'npx hardhat run scripts/deploy.js --network localhost'");
            setLoading(false);
            return;
        }

        const fetchPosts = async () => {
            try {
                // --- THIS IS THE FIX ---
                // The new way to create a provider in ethers v6
                const provider = new JsonRpcProvider(localRpcUrl);
                
                const contract = new ethers.Contract(contractAddress, contractAbi, provider);
                const fetchedPosts = await contract.getAllPosts();
                
                const formattedPosts = fetchedPosts.map(post => ({
                    ipfsHash: post.ipfsHash,
                    author: post.author,
                    // In ethers v6, results are BigInt, so we must convert them to Number
                    timestamp: Number(post.timestamp) 
                }));

                setPosts(formattedPosts);

            } catch (err) {
                console.error("Error fetching posts:", err);
                setError("Could not fetch posts. Is your local blockchain running? Did you deploy the contract?");
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, [contractAddress, contractAbi]); // Re-run if these details change

    if (loading) {
        return <div className="post-card" style={{ textAlign: 'center' }}>Loading posts from local blockchain...</div>;
    }

    if (error) {
        return <div className="post-card" style={{ textAlign: 'center', color: 'red' }}>{error}</div>;
    }

    return (
        <div className="feed">
            <h2 style={{ textAlign: 'center' }}>Local Blockchain Feed</h2>
            
            {posts.length === 0 ? (
                <div className="post-card" style={{ textAlign: 'center' }}>
                    <p>No posts found on the local blockchain.</p>
                </div>
            ) : (
                [...posts].reverse().map((post, index) => (
                    <div key={index} className="post-card">
                        <p><strong>Content:</strong> {post.ipfsHash}</p>
                        <p><small><strong>Author:</strong> {post.author}</small></p>
                        <p><small><strong>Timestamp:</strong> {new Date(post.timestamp * 1000).toLocaleString()}</small></p>
                    </div>
                ))
            )}
        </div>
    );
}

export default BlockchainFeed;
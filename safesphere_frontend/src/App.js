import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './HomePage';
import BlockchainFeed from './BlockchainFeed';
import './App.css';

// This is the main App component that manages the state of the mock blockchain.
function App() {
    // This 'useState' hook will act as our simple, in-memory blockchain.
    const [blockchainPosts, setBlockchainPosts] = useState([]);

    // THIS FUNCTION IS NOW UPDATED
    // It now accepts the real IPFS hash from the CreatePostForm component.
    const addBlockchainPost = (content, ipfsHash) => {
        const newPost = {
            content: content,
            ipfsHash: ipfsHash, // Store the real IPFS hash
            timestamp: new Date().toLocaleString(),
            // Create a random, convincing-looking wallet address for the demo
            author: `0x${[...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`
        };
        // We add the new post to the beginning of the array.
        setBlockchainPosts([newPost, ...blockchainPosts]);
    };

    return (
        <Router>
            <div className="container">
                <header className="app-header">
                    <h1>Social Platform Demo: AI & Blockchain</h1>
                </header>
                <nav>
                    <Link to="/">AI Moderated Feed</Link>
                    <Link to="/blockchain">Blockchain Posts</Link>
                </nav>
                <Routes>
                    <Route path="/" element={<HomePage onBlockchainPost={addBlockchainPost} />} />
                    <Route path="/blockchain" element={<BlockchainFeed posts={blockchainPosts} />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
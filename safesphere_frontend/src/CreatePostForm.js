import React, { useState } from 'react';
import axios from 'axios';

// --- ▼▼▼ YOUR PINATA KEYS ARE NOW ADDED ▼▼▼ ---
const PINATA_API_KEY = "fcde5dba4d8f9095a41f";
const PINATA_SECRET_KEY = "3e89b017ea8d786b86a406ca12b8a85c209ad1b625076c10bf1df0edc106df6a";
// --- ▲▲▲ END OF CONFIGURATION ▲▲▲ ---

const API_URL = 'http://localhost:8000/api';

function CreatePostForm({ onServerPost, onBlockchainPost }) {
    const [content, setContent] = useState('');
    const [status, setStatus] = useState('');

    const handleServerSubmit = (e) => {
        e.preventDefault();
        axios.post(`${API_URL}/posts/`, { content })
            .then(() => {
                setStatus('Post saved to the main server feed!');
                setContent('');
                onServerPost();
            })
            .catch(err => setStatus('Failed to post to server.'));
    };

    const handleBlockchainSubmit = async (e) => {
        e.preventDefault();
        if (!content) return;
        setStatus('Processing decentralized post...');

        try {
            setStatus('Step 1/2: Uploading content to IPFS...');
            const ipfsResponse = await axios.post("https://api.pinata.cloud/pinning/pinJSONToIPFS", 
                { pinataContent: { text: content } },
                { headers: { pinata_api_key: PINATA_API_KEY, pinata_secret_api_key: PINATA_SECRET_KEY } }
            );
            
            const ipfsHash = ipfsResponse.data.IpfsHash;
            setStatus(`Step 2/2: Content stored on IPFS! Hash: ${ipfsHash}`);

            onBlockchainPost(content, ipfsHash);
            
            setContent('');

        } catch (error) {
            console.error("IPFS upload failed:", error);
            setStatus("Error: Could not upload content to IPFS. Please double-check your Pinata API keys.");
        }
    };

    return (
        <div className="post-card create-post-form">
            <form>
                <textarea
                    value={content}
                    onChange={e => setContent(e.target.value)}
                    placeholder="What's on your mind?"
                    required
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '⑩px' }}>
                    <button type="button" onClick={handleServerSubmit}>Post to AI Feed</button>
                    <button type="button" onClick={handleBlockchainSubmit} className="blockchain-button">
                        Commit to Blockchain
                    </button>
                </div>
            </form>
            {status && <p className="status-text">{status}</p>}
        </div>
    );
}

export default CreatePostForm;
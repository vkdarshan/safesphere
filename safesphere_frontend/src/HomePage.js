// src/HomePage.js
// This is the final, corrected version with the copy-paste error removed.

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CreatePostForm from './CreatePostForm';

// This is the URL for your Django backend.
const API_URL = 'http://localhost:8000/api';

// --- THIS IS THE DISPLAY COMPONENT. IT LIVES HERE NOW. ---
function ModerationResult({ result }) {
    if (!result) return null;

    const resultStyle = {
        padding: '12px',
        marginTop: '15px',
        borderRadius: '8px',
        fontWeight: 'bold',
        color: 'white',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        backgroundColor: result.status === 'success' ? 'rgba(40, 167, 69, 0.5)' : 'rgba(220, 53, 69, 0.5)',
    };

    return (
        <div style={resultStyle}>
            <p style={{ margin: 0 }}>{result.message}</p>
        </div>
    );
}

function HomePage({ onBlockchainPost }) {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchServerPosts = () => {
        setLoading(true);
        axios.get(`${API_URL}/posts/`)
            .then(res => setPosts(res.data))
            .catch(err => console.error("Error fetching posts:", err))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchServerPosts();
    }, []);

    if (loading) return <p style={{ textAlign: 'center' }}>Loading feed...</p>;

    return (
        <div>
            <CreatePostForm onServerPost={fetchServerPosts} onBlockchainPost={onBlockchainPost} />
            <div className="feed" style={{ marginTop: '20px' }}>
                {posts.map(post => <Post key={post.id} postData={post} onCommentPosted={fetchServerPosts} />)}
            </div>
        </div>
    );
}

function Post({ postData, onCommentPosted }) {
    return (
        <div className="post-card">
            <p className="post-author" style={{ fontWeight: 'bold' }}>{postData.author.username}</p>
            {postData.media_url && (
                <img src={postData.media_url} alt={postData.content} className="post-media" />
            )}
            <p>{postData.content}</p>
            <div className="comment-section" style={{ marginTop: '20px', paddingTop: '15px', borderTop: '1px solid rgba(255, 255, 255, 0.2)' }}>
                <h4 style={{ margin: '0 0 10px 0' }}>Comments</h4>
                <CommentForm postId={postData.id} onCommentPosted={onCommentPosted} />
            </div>
        </div>
    );
}

function CommentForm({ postId, onCommentPosted }) {
    const [content, setContent] = useState('');
    const [moderationResult, setModerationResult] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim()) return;
        setModerationResult(null);

        try {
            const response = await axios.post(`${API_URL}/posts/${postId}/comments/`, { content });
            const resultData = response.data;
            console.log("✅ Success! Backend Response:", resultData);

            const userMessage = resultData.message;
            const action = resultData.action_taken;
            const percentage = resultData.toxicity_percentage;

            setModerationResult({
                status: action === 'ALLOWED' ? 'success' : 'rejected',
                message: `${userMessage} (Toxicity: ${percentage})`,
            });
            
            // if (action === 'ALLOWED' || action === 'HIDDEN') {
            //     onCommentPosted();
            // }
            setContent('');

        } catch (error) {
            console.error("❌ AXIOS ERROR:", error.response || error);
            const resultData = error.response?.data;
            if (resultData) {
                const userMessage = resultData.message;
                const percentage = resultData.toxicity_percentage;
                setModerationResult({
                    status: 'rejected',
                    message: `${userMessage} (Toxicity: ${percentage})`,
                });
            } else {
                setModerationResult({
                    status: 'rejected',
                    message: 'Error: Could not connect to the server.',
                });
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginTop: '10px' }}>
            <textarea
                placeholder="Add a comment to test moderation..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                // --- THIS IS THE CORRECTED LINE ---
                style={{ width: '100%', minHeight: '60px', color: 'black', borderRadius: '8px', padding: '8px', border: '1px solid #ccc' }}
            />
            <button type="submit" className="button-primary" style={{ marginTop: '10px' }}>
                Post Comment
            </button>
            {moderationResult && <ModerationResult result={moderationResult} />}
        </form>
    );
}

export default HomePage;
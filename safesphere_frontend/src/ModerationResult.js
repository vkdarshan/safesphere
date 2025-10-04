// src/ModerationResult.js
import React from 'react';

function ModerationResult({ result }) {
    if (!result) return null;

    // Interpret response tone based on the message or HTTP status
    const msg = result.message?.toLowerCase() || '';
    let mode = 'success'; // default

    if (msg.includes('rejected') || msg.includes('toxic')) {
        mode = 'error';
    } else if (msg.includes('hidden') || msg.includes('review')) {
        mode = 'warning';
    }

    const styles = {
        success: {
            border: '2px solid #28a745',
            backgroundColor: '#e9f7ec',
            color: '#155724'
        },
        warning: {
            border: '2px solid #ffc107',
            backgroundColor: '#fff3cd',
            color: '#856404'
        },
        error: {
            border: '2px solid #dc3545',
            backgroundColor: '#f8d7da',
            color: '#721c24'
        }
    };

    const boxStyle = {
        padding: '15px',
        borderRadius: '8px',
        marginTop: '15px',
        ...styles[mode]
    };

    return (
        <div style={boxStyle}>
            <p style={{ fontWeight: 'bold' }}>Moderation Result:</p>
            <p>{result.message}</p>
            {result.percentage && (
                <p><strong>Toxicity Score:</strong> {result.percentage}</p>
            )}
        </div>
    );
}

export default ModerationResult;

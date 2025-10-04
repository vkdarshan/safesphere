// This is the final, integrated code for src/App.js

import React from 'react';
import HomePage from './HomePage';
import './App.css';

function App() {
    return (
        <div> {/* Use a simple div instead of the Router */}
            <div className="container">
                <header className="app-header">
                    <h1>SafeSphere: A Decentralized Social Platform</h1>
                </header>
                {/* The HomePage is now the entire application */}
                <HomePage />
            </div>
        </div>
    );
}

export default App;
import React, { useState } from 'react';
import BaggageForm from './components/BaggageForm';
import TagPreview from './components/TagPreview';
import './App.css';

function App() {
    const [tagData, setTagData] = useState(null);

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>Airport Baggage Tag Generator</h1>
            </header>
            <main className="app-main">
                <BaggageForm onTagGenerated={setTagData} />
                <TagPreview tagData={tagData} />
            </main>
        </div>
    );
}

export default App;

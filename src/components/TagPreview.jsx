import React from 'react';
import Barcode from './Barcode';
import './TagPreview.css';

function TagPreview({ tagData }) {
    if (!tagData) {
        return (
            <div className="tag-preview-panel" data-testid="tag-preview">
                <p className="placeholder-message">
                    Fill in the form and click &quot;Generate Tag&quot; to see the preview.
                </p>
            </div>
        );
    }

    const { passengerName, flightNumber, tagNumber } = tagData;

    return (
        <div className="tag-preview-panel" data-testid="tag-preview">
            <div className="tag-strip">
                <div className="tag-hole-section">
                    <div className="tag-hole" />
                </div>
                <div className="tag-main">
                    <div className="tag-header">
                        <span className="tag-header-label">BAGGAGE TAG</span>
                    </div>
                    <div className="tag-body">
                        <div className="tag-info-row">
                            <div className="tag-field">
                                <span className="tag-label">PASSENGER NAME</span>
                                <span className="tag-value" data-testid="tag-passenger-name">
                                    {passengerName}
                                </span>
                            </div>
                            <div className="tag-field tag-field-flight">
                                <span className="tag-label">FLIGHT</span>
                                <span className="tag-value tag-flight" data-testid="tag-flight-number">
                                    {flightNumber}
                                </span>
                            </div>
                        </div>
                        <div className="tag-field">
                            <span className="tag-label">TAG NUMBER</span>
                            <span className="tag-value tag-number-value" data-testid="tag-number">
                                {tagNumber}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="tag-tearoff">
                    <div className="tag-tearoff-inner">
                        <Barcode />
                        <p className="tag-number-small">{tagNumber}</p>
                    </div>
                </div>
            </div>
            <button
                className="print-button"
                data-testid="print-tag-button"
                onClick={() => window.print()}
            >
                Print Tag
            </button>
        </div>
    );
}

export default TagPreview;

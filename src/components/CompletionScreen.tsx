import React from 'react';

interface CompletionScreenProps {
    totalTime: number;
    onReset: () => void;
}

const CompletionScreen: React.FC<CompletionScreenProps> = ({ totalTime, onReset }) => {
    return (
        <div>
            <h2>You are all set!</h2>
            <p>Total time spent: {totalTime / 1000} seconds</p>
            <button onClick={onReset} className="mt-4 py-2 px-4 bg-red-500 text-white">
                Reset
            </button>
        </div>
    );
};

export default CompletionScreen;

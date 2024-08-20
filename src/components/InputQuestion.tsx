import React, { useState } from 'react';

interface InputQuestionProps {
    question: string;
    onSubmit: (answer: string) => void;
}

const InputQuestion: React.FC<InputQuestionProps> = ({ question, onSubmit }) => {
    const [inputValue, setInputValue] = useState('');

    return (
        <div>
            <h2>{question}</h2>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="border p-2"
            />
            <button
                onClick={() => onSubmit(inputValue)}
                className="mt-4 py-2 px-4 bg-blue-500 text-white"
                disabled={!inputValue}
            >
                Next
            </button>
        </div>
    );
};

export default InputQuestion;

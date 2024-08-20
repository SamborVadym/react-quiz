import React from 'react';

interface SingleVariantQuestionProps {
    question: string;
    options: string[];
    onSelect: (answer: string) => void;
    selectedAnswer: string | unknown;
}

const SingleVariantQuestion: React.FC<SingleVariantQuestionProps> = ({
     question,
     options,
     onSelect,
     selectedAnswer,
}) => {
    return (
        <div>
            <h2>{question}</h2>
            {options.map((option) => (
                <div key={option}>
                    <input
                        type="radio"
                        id={option}
                        name="single-variant"
                        value={option}
                        checked={selectedAnswer === option}
                        onChange={() => onSelect(option)}
                    />
                    <label htmlFor={option}>{option}</label>
                </div>
            ))}
        </div>
    );
};

export default SingleVariantQuestion;

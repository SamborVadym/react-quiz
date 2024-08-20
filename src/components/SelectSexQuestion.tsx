import React from 'react';

interface SelectSexQuestionProps {
    question: string;
    options: string[];
    onSelect: (answer: string) => void;
    selectedAnswer: string | unknown;
}

const SelectSexQuestion: React.FC<SelectSexQuestionProps> = ({
    question,
    options,
    onSelect,
    selectedAnswer,
}) => {

    return (
        <div>
            <h2 className="text-base font-semibold leading-8 text-gray-900">{question}</h2>
            <p>Please select your sex.</p>
            <div className="flex space-x-4 justify-center mt-4">
                {options.map((option) => (
                    <button
                        key={option}
                        onClick={() => onSelect(option)}
                        className={`py-2 px-4 border ${selectedAnswer === option ? 'bg-blue-500 text-white' : 'bg-white text-black'}`}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default SelectSexQuestion;

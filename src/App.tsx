import React, { useState, useEffect } from 'react';
import { useQuiz } from './hooks/useQuiz';
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import SelectSexQuestion from './components/SelectSexQuestion';
import SingleVariantQuestion from './components/SingleVariantQuestion';
import InputQuestion from './components/InputQuestion';
import CompletionScreen from './components/CompletionScreen';

const App: React.FC = () => {
    const {
        currentQuestion,
        currentQuestionIndex,
        answers,
        saveAnswer,
        nextQuestion,
        previousQuestion,
        resetQuiz,
        times,
    } = useQuiz();

    const [shouldShowSingleVariantQuestion, setShouldShowSingleVariantQuestion] = useState(false);

    useEffect(() => {
        if (answers[1] === 'Female') {
            setShouldShowSingleVariantQuestion(true);
        } else {
            setShouldShowSingleVariantQuestion(false);
        }
    }, [answers]);

    const renderQuestion = () => {
        switch (currentQuestion.type) {
            case 'select-sex':
                return (
                    <SelectSexQuestion
                        question={currentQuestion.question}
                        options={currentQuestion.options!}
                        onSelect={(answer) => {
                            saveAnswer(currentQuestion.id, answer);
                            nextQuestion();
                        }}
                        selectedAnswer={answers[currentQuestion.id]}
                    />
                );
            case 'single-variant':
                if (shouldShowSingleVariantQuestion) {
                    return (
                        <SingleVariantQuestion
                            question={currentQuestion.question}
                            options={currentQuestion.options!}
                            onSelect={(answer) => {
                                saveAnswer(currentQuestion.id, answer);
                                nextQuestion();
                            }}
                            selectedAnswer={answers[currentQuestion.id]}
                        />
                    );
                } else {
                    nextQuestion();
                }
                break;
            case 'custom-input':
                return (
                    <InputQuestion
                        question={currentQuestion.question}
                        onSubmit={(answer) => {
                            saveAnswer(currentQuestion.id, answer);
                            nextQuestion();
                        }}
                    />
                );
            default:
                return null;
        }
    };

    const totalTime = Object.values(times).reduce((acc, time) => acc + time, 0);

    return (
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <Dialog open={true} onClose={() => {}} className="relative z-10 focus:outline-none">
                <DialogPanel
                    transition
                    className="mx-auto relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
                >
                    <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                        <div className="sm:flex sm:items-start">
                            <div className="w-full text-center sm:text-left">
                                <DialogTitle as="h3" className="text-base font-semibold leading-6 text-gray-900">
                                    <div className="flex justify-between items-center p-4">
                                        <button
                                            disabled={currentQuestionIndex === 0 || currentQuestionIndex === (answers[1] === 'Female' ? 3 : 2)}
                                            onClick={previousQuestion}
                                            className="py-2 flex text-black"
                                        >
                                            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor"
                                                 strokeWidth="2" viewBox="0 0 24 24"
                                                 xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round"
                                                      d="M15 19l-7-7 7-7"></path>
                                            </svg>

                                            Back
                                        </button>
                                        Goals
                                        <p>{currentQuestionIndex + 1}</p>
                                    </div>
                                </DialogTitle>
                                <div className="px-4">
                                    <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                                        <div className="bg-blue-500 h-full rounded-full"
                                             style={{width: `${(answers[1] === 'Female' ? 33.33 : 50)* (currentQuestionIndex)}%`}}></div>
                                    </div>
                                </div>
                                <div className="p-4">
                                    {currentQuestionIndex >= (answers[1] === 'Female' ? 3 : 2) ? (
                                        <CompletionScreen totalTime={totalTime} onReset={resetQuiz} />
                                    ) : renderQuestion()}
                                </div>
                            </div>
                        </div>
                    </div>
                </DialogPanel>
            </Dialog>
        </div>
    );
};

export default App;

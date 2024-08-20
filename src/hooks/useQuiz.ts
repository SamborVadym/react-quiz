import { useState, useEffect } from 'react';
import { questions, Question, ConditionalBlock } from '../data/questions';

export const useQuiz = () => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<number, unknown>>({});
    const [times, setTimes] = useState<Record<number, number>>({});
    const [startTime, setStartTime] = useState<number>(Date.now());
    const [conditionalQuestions, setConditionalQuestions] = useState<ConditionalBlock[]>([]);
    const [currentQuestions, setCurrentQuestions] = useState<Question[]>(questions);

    const currentQuestion = currentQuestions[currentQuestionIndex];

    const accumulateTime = () => {
        const elapsedTime = Date.now() - startTime;
        setTimes((prevTimes) => ({
            ...prevTimes,
            [currentQuestion.id]: (prevTimes[currentQuestion.id] || 0) + elapsedTime,
        }));
    };

    const saveAnswer = (questionId: number, answer: unknown) => {
        setAnswers((prevAnswers) => {
            const updatedAnswers = { ...prevAnswers, [questionId]: answer };
            const conditional: ConditionalBlock[] = answer === 'Female'
                ? questions.find(q => q.id === questionId)?.conditionalBlocks?.female || []
                : [];
            setConditionalQuestions(conditional);
            return updatedAnswers;
        });
    };

    const nextQuestion = () => {
        accumulateTime();
        setStartTime(Date.now());
        setCurrentQuestionIndex((prev) => prev + 1);
    };

    const previousQuestion = () => {
        accumulateTime();
        setStartTime(Date.now());
        setCurrentQuestionIndex((prev) => prev - 1);
    };

    const resetQuiz = () => {
        setCurrentQuestionIndex(0);
        setAnswers({});
        setTimes({});
        setStartTime(Date.now());
        setConditionalQuestions([]);
        setCurrentQuestions(questions);
    };

    useEffect(() => {
        const savedAnswers = sessionStorage.getItem('quiz-answers');
        const savedTimes = sessionStorage.getItem('quiz-times');
        const savedQuestionIndex = sessionStorage.getItem('quiz-current-question-index');

        if (savedAnswers && savedTimes && savedQuestionIndex) {
            setAnswers(JSON.parse(savedAnswers));
            setTimes(JSON.parse(savedTimes));
            setCurrentQuestionIndex(JSON.parse(savedQuestionIndex));
        }
    }, []);

    useEffect(() => {
        sessionStorage.setItem('quiz-answers', JSON.stringify(answers));
        sessionStorage.setItem('quiz-times', JSON.stringify(times));
        sessionStorage.setItem('quiz-current-question-index', JSON.stringify(currentQuestionIndex));
    }, [answers, times, currentQuestionIndex]);

    useEffect(() => {
        setCurrentQuestions((prevQuestions) => {
            let updatedQuestions: Question[] = [...prevQuestions];

            updatedQuestions = [
                ...updatedQuestions.slice(0, 1),
                ...conditionalQuestions,
                ...updatedQuestions.slice(1),
            ];

            if (currentQuestionIndex === 0 && updatedQuestions.length === 3) {
                updatedQuestions = updatedQuestions.filter((_, index) => index !== 1);
            }

            return updatedQuestions;
        });
    }, [conditionalQuestions, currentQuestionIndex]);

    return {
        currentQuestion,
        currentQuestionIndex,
        answers,
        times,
        saveAnswer,
        nextQuestion,
        previousQuestion,
        resetQuiz,
    };
};

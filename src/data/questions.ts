interface AdditionalOptions {
    hideNextButton?: boolean;
}

export interface ConditionalBlock {
    id: number;
    question: string;
    type: 'single-variant' | 'custom-input';
    options?: string[];
}

export interface Question {
    id: number;
    type: 'select-sex' | 'single-variant' | 'custom-input';
    question: string;
    options?: string[];
    additionalOptions?: AdditionalOptions;
    conditionalBlocks?: {
        female?: ConditionalBlock[];
        male?: ConditionalBlock[];
    };
}

export const questions: Question[] = [
    {
        id: 1,
        type: 'select-sex',
        question: 'What is your gender assigned at birth?',
        options: ['Male', 'Female'],
        additionalOptions: {
            hideNextButton: true,
        },
        conditionalBlocks: {
            female: [
                {
                    id: 2,
                    question: 'Are you currently pregnant or breastfeeding?',
                    type: 'single-variant',
                    options: ['Yes', 'No'],
                },
            ],
        },
    },
    {
        id: 3,
        question: 'Do you have any known allergies?',
        type: 'custom-input',
    },
];

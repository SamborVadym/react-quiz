export interface TestQuestion {
  id: string;
  title: string;
  options: readonly string[];
  correct: string;
}

export interface TestDefinition {
  title: string;
  /** Time for the whole test; when it runs out the test finishes automatically. */
  timeLimitMs: number;
  questions: readonly TestQuestion[];
}

export const generalKnowledgeTest: TestDefinition = {
  title: 'General knowledge test',
  timeLimitMs: 10 * 60 * 1000,
  questions: [
    {
      id: 'largest-planet',
      title: 'Which is the largest planet in the Solar System?',
      options: ['Saturn', 'Jupiter', 'Neptune', 'Earth'],
      correct: 'Jupiter',
    },
    {
      id: 'gold-symbol',
      title: 'What is the chemical symbol for gold?',
      options: ['Ag', 'Gd', 'Au', 'Go'],
      correct: 'Au',
    },
    {
      id: 'largest-ocean',
      title: 'Which is the largest ocean on Earth?',
      options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
      correct: 'Pacific',
    },
    {
      id: 'mona-lisa',
      title: 'Who painted the Mona Lisa?',
      options: ['Michelangelo', 'Leonardo da Vinci', 'Raphael', 'Rembrandt'],
      correct: 'Leonardo da Vinci',
    },
    {
      id: 'australia-capital',
      title: 'What is the capital of Australia?',
      options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'],
      correct: 'Canberra',
    },
    {
      id: 'red-planet',
      title: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Mercury', 'Jupiter'],
      correct: 'Mars',
    },
    {
      id: 'romeo-juliet',
      title: 'Who wrote "Romeo and Juliet"?',
      options: ['Charles Dickens', 'Jane Austen', 'William Shakespeare', 'Mark Twain'],
      correct: 'William Shakespeare',
    },
    {
      id: 'water-boiling',
      title: 'At what temperature does water boil at sea level?',
      options: ['90 °C', '100 °C', '110 °C', '120 °C'],
      correct: '100 °C',
    },
    {
      id: 'hardest-substance',
      title: 'What is the hardest natural substance?',
      options: ['Quartz', 'Granite', 'Iron', 'Diamond'],
      correct: 'Diamond',
    },
    {
      id: 'ww2-end',
      title: 'In which year did World War II end?',
      options: ['1939', '1944', '1945', '1950'],
      correct: '1945',
    },
    {
      id: 'photosynthesis',
      title: 'Which gas do plants take from the air for photosynthesis?',
      options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'],
      correct: 'Carbon dioxide',
    },
    {
      id: 'bones',
      title: 'How many bones are in the adult human body?',
      options: ['186', '206', '212', '256'],
      correct: '206',
    },
    {
      id: 'japan-currency',
      title: 'What is the currency of Japan?',
      options: ['Won', 'Yuan', 'Yen', 'Ringgit'],
      correct: 'Yen',
    },
    {
      id: 'smallest-prime',
      title: 'What is the smallest prime number?',
      options: ['0', '1', '2', '3'],
      correct: '2',
    },
    {
      id: 'continents',
      title: 'How many continents are there in the most common model?',
      options: ['5', '6', '7', '8'],
      correct: '7',
    },
  ],
};

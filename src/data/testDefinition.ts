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
  /** How many questions each attempt picks at random from the pool. */
  questionsPerAttempt: number;
  /** Pool of questions; options are shuffled for every attempt. */
  questions: readonly TestQuestion[];
}

export const generalKnowledgeTest: TestDefinition = {
  title: 'General knowledge test',
  timeLimitMs: 10 * 60 * 1000,
  questionsPerAttempt: 10,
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
    {
      id: 'canada-capital',
      title: 'What is the capital of Canada?',
      options: ['Toronto', 'Vancouver', 'Ottawa', 'Montreal'],
      correct: 'Ottawa',
    },
    {
      id: 'longest-bone',
      title: 'Which is the longest bone in the human body?',
      options: ['Tibia', 'Femur', 'Humerus', 'Spine'],
      correct: 'Femur',
    },
    {
      id: 'water-freezing-f',
      title: 'At what temperature does water freeze in degrees Fahrenheit?',
      options: ['0 °F', '32 °F', '100 °F', '212 °F'],
      correct: '32 °F',
    },
    {
      id: 'hexagon',
      title: 'How many sides does a hexagon have?',
      options: ['5', '6', '7', '8'],
      correct: '6',
    },
    {
      id: 'relativity',
      title: 'Who developed the theory of relativity?',
      options: ['Isaac Newton', 'Niels Bohr', 'Albert Einstein', 'Galileo Galilei'],
      correct: 'Albert Einstein',
    },
    {
      id: 'atomic-number-1',
      title: 'Which element has atomic number 1?',
      options: ['Helium', 'Hydrogen', 'Oxygen', 'Carbon'],
      correct: 'Hydrogen',
    },
    {
      id: 'hot-desert',
      title: 'What is the largest hot desert in the world?',
      options: ['Gobi', 'Kalahari', 'Sahara', 'Atacama'],
      correct: 'Sahara',
    },
    {
      id: 'statue-of-liberty',
      title: 'Which country gave the Statue of Liberty to the United States?',
      options: ['United Kingdom', 'France', 'Spain', 'Italy'],
      correct: 'France',
    },
    {
      id: 'tallest-mountain',
      title: 'What is the highest mountain above sea level?',
      options: ['K2', 'Kilimanjaro', 'Mont Blanc', 'Mount Everest'],
      correct: 'Mount Everest',
    },
    {
      id: 'moon-walk',
      title: 'Who was the first person to walk on the Moon?',
      options: ['Buzz Aldrin', 'Yuri Gagarin', 'Neil Armstrong', 'Michael Collins'],
      correct: 'Neil Armstrong',
    },
    {
      id: 'sqrt-144',
      title: 'What is the square root of 144?',
      options: ['11', '12', '13', '14'],
      correct: '12',
    },
    {
      id: 'football-players',
      title: 'How many players does a football (soccer) team have on the field?',
      options: ['9', '10', '11', '12'],
      correct: '11',
    },
    {
      id: 'moonlight-sonata',
      title: 'Who composed the "Moonlight Sonata"?',
      options: ['Mozart', 'Bach', 'Beethoven', 'Chopin'],
      correct: 'Beethoven',
    },
    {
      id: 'japan-capital',
      title: 'What is the capital of Japan?',
      options: ['Kyoto', 'Osaka', 'Tokyo', 'Seoul'],
      correct: 'Tokyo',
    },
    {
      id: 'universal-donor',
      title: 'Which blood type is known as the universal donor?',
      options: ['AB positive', 'O negative', 'A negative', 'B positive'],
      correct: 'O negative',
    },
    {
      id: 'light-speed',
      title: 'What is the approximate speed of light in a vacuum?',
      options: ['30,000 km/s', '150,000 km/s', '300,000 km/s', '3,000,000 km/s'],
      correct: '300,000 km/s',
    },
    {
      id: 'colosseum',
      title: 'In which city is the Colosseum?',
      options: ['Athens', 'Rome', 'Paris', 'Istanbul'],
      correct: 'Rome',
    },
    {
      id: 'hours-week',
      title: 'How many hours are there in a week?',
      options: ['144', '156', '168', '172'],
      correct: '168',
    },
    {
      id: 'closest-planet',
      title: 'Which planet is closest to the Sun?',
      options: ['Venus', 'Mercury', 'Mars', 'Earth'],
      correct: 'Mercury',
    },
    {
      id: 'orwell',
      title: 'Who wrote the novel "1984"?',
      options: ['Aldous Huxley', 'Ray Bradbury', 'George Orwell', 'H. G. Wells'],
      correct: 'George Orwell',
    },
    {
      id: 'brazil-language',
      title: 'What is the official language of Brazil?',
      options: ['Spanish', 'Portuguese', 'English', 'French'],
      correct: 'Portuguese',
    },
    {
      id: 'largest-mammal',
      title: 'What is the largest mammal on Earth?',
      options: ['African elephant', 'Blue whale', 'Giraffe', 'Sperm whale'],
      correct: 'Blue whale',
    },
    {
      id: 'right-angle',
      title: 'How many degrees are in a right angle?',
      options: ['45', '90', '180', '360'],
      correct: '90',
    },
    {
      id: 'ancient-wonder',
      title: 'Which of the Seven Wonders of the Ancient World still stands today?',
      options: ['Hanging Gardens of Babylon', 'Colossus of Rhodes', 'Great Pyramid of Giza', 'Lighthouse of Alexandria'],
      correct: 'Great Pyramid of Giza',
    },
    {
      id: 'heart',
      title: 'Which organ pumps blood through the human body?',
      options: ['Liver', 'Lungs', 'Heart', 'Kidneys'],
      correct: 'Heart',
    },
  ],
};

import type { PersistenceOptions, RandomOptions } from './common';

export type FlowStage = 'profile' | 'intro' | 'test' | 'results';

export type UseQuizFlowOptions = PersistenceOptions & RandomOptions;

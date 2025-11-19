export interface MountEnergy {
  name: string;
  value: number; // 0-100
  description: string;
}

export interface AnalysisResult {
  atmosphere: {
    impression: string;
    energyType: string;
  };
  foundation: {
    handShape: string; // e.g., Fire Hand, Water Hand
    coreAnalysis: string;
  };
  flow: {
    lifeLine: string;
    wisdomLine: string;
    emotionLine: string;
    careerLine: string;
  };
  source: {
    analysis: string;
    mounts: MountEnergy[];
  };
  conclusion: {
    story: string;
    potential: string;
    advice: string;
  };
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR',
}
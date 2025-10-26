export enum Symbol {
  CHERRY = "C",
  LEMON = "L",
  ORANGE = "O",
  WATERMELON = "W",
}

export const SYMBOL_REWARDS = {
  [Symbol.CHERRY]: 10,
  [Symbol.LEMON]: 20,
  [Symbol.ORANGE]: 30,
  [Symbol.WATERMELON]: 40,
};

export interface GameSession {
  sessionId: string;
  credits: number;
  active: boolean;
}

export interface RollResult {
  symbols: Symbol[];
  won: boolean;
  reward: number;
  credits: number;
  sessionId: string;
}

export interface CashOutResult {
  sessionId: string;
  finalCredits: number;
  profit: number;
}

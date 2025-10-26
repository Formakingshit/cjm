import { GameSession, RollResult, CashOutResult } from "./types";

const API_URL = "http://localhost:3001";

export const api = {
  async startGame(): Promise<GameSession> {
    const response = await fetch(`${API_URL}/game/start`, {
      method: "POST",
    });
    return response.json();
  },

  async roll(sessionId: string): Promise<RollResult> {
    const response = await fetch(`${API_URL}/game/roll`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sessionId }),
    });
    return response.json();
  },

  async cashOut(sessionId: string): Promise<CashOutResult> {
    const response = await fetch(`${API_URL}/game/cashout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sessionId }),
    });
    return response.json();
  },
};

import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from "@nestjs/common";
import { v4 as uuidv4 } from "uuid";
import {
  Symbol,
  SYMBOL_REWARDS,
  GameSession,
  RollResult,
  CashOutResult,
} from "./game.types";

@Injectable()
export class GameService {
  private sessions: Map<string, GameSession> = new Map();
  private readonly INITIAL_CREDITS = 10;
  private readonly ROLL_COST = 1;

  createSession(): GameSession {
    const sessionId = uuidv4();
    const session: GameSession = {
      sessionId,
      credits: this.INITIAL_CREDITS,
      active: true,
    };
    this.sessions.set(sessionId, session);
    return session;
  }

  getSession(sessionId: string): GameSession {
    const session = this.sessions.get(sessionId);
    if (!session) {
      throw new NotFoundException("Session not found");
    }
    if (!session.active) {
      throw new BadRequestException("Session is not active");
    }
    return session;
  }

  roll(sessionId: string): RollResult {
    const session = this.getSession(sessionId);

    if (session.credits < this.ROLL_COST) {
      throw new BadRequestException("Insufficient credits");
    }

    // Deduct the roll cost
    session.credits -= this.ROLL_COST;

    // Generate initial roll
    let symbols = this.generateRoll();
    let won = this.checkWin(symbols);

    // Apply cheating logic if the player won
    if (won) {
      const shouldCheat = this.shouldCheat(session.credits);
      if (shouldCheat) {
        // Re-roll until we get a losing combination
        symbols = this.generateRoll();
        won = this.checkWin(symbols);
      }
    }

    // Calculate reward
    const reward = won ? SYMBOL_REWARDS[symbols[0]] : 0;
    session.credits += reward;

    return {
      symbols,
      won,
      reward,
      credits: session.credits,
      sessionId,
    };
  }

  cashOut(sessionId: string): CashOutResult {
    const session = this.getSession(sessionId);

    const finalCredits = session.credits;
    const profit = finalCredits - this.INITIAL_CREDITS;

    // Close the session
    session.active = false;

    return {
      sessionId,
      finalCredits,
      profit,
    };
  }

  private generateRoll(): Symbol[] {
    const symbols = Object.values(Symbol);
    return [
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
    ];
  }

  private checkWin(symbols: Symbol[]): boolean {
    return symbols[0] === symbols[1] && symbols[1] === symbols[2];
  }

  private shouldCheat(credits: number): boolean {
    if (credits < 40) {
      // No cheating, truly random
      return false;
    } else if (credits >= 40 && credits <= 60) {
      // 30% chance to re-roll (cheat)
      return Math.random() < 0.3;
    } else {
      // Above 60 credits: 60% chance to re-roll (cheat)
      return Math.random() < 0.6;
    }
  }
}

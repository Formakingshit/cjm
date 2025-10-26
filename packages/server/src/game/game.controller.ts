import { Controller, Post, Get, Param, Body } from "@nestjs/common";
import { GameService } from "./game.service";
import { GameSession, RollResult, CashOutResult } from "./game.types";

@Controller("game")
export class GameController {
  constructor(private readonly gameService: GameService) {}

  @Post("start")
  startGame(): GameSession {
    return this.gameService.createSession();
  }

  @Get("session/:sessionId")
  getSession(@Param("sessionId") sessionId: string): GameSession {
    return this.gameService.getSession(sessionId);
  }

  @Post("roll")
  roll(@Body("sessionId") sessionId: string): RollResult {
    return this.gameService.roll(sessionId);
  }

  @Post("cashout")
  cashOut(@Body("sessionId") sessionId: string): CashOutResult {
    return this.gameService.cashOut(sessionId);
  }
}

# 🎰 Casino Jackpot - Backend

Nest.js backend for the Casino Jackpot slot machine game.

## 📦 Installation

```bash
npm install
```

## 🚀 Running the Server

### Development mode (with hot reload)

```bash
npm run start:dev
```

### Production mode

```bash
npm run build
npm run start:prod
```

Server runs on `http://localhost:3001`

## 🔌 API Endpoints

### Start a New Game

```http
POST /game/start
```

**Response:**

```json
{
  "sessionId": "uuid",
  "credits": 10,
  "active": true
}
```

### Get Session State

```http
GET /game/session/:sessionId
```

**Response:**

```json
{
  "sessionId": "uuid",
  "credits": 10,
  "active": true
}
```

### Perform a Spin

```http
POST /game/roll
Content-Type: application/json

{
  "sessionId": "uuid"
}
```

**Response:**

```json
{
  "symbols": ["C", "C", "C"],
  "won": true,
  "reward": 10,
  "credits": 19,
  "sessionId": "uuid"
}
```

### Cash Out

```http
POST /game/cashout
Content-Type: application/json

{
  "sessionId": "uuid"
}
```

**Response:**

```json
{
  "sessionId": "uuid",
  "finalCredits": 15,
  "profit": 5
}
```

## 🎮 Game Mechanics

### Symbols and Rewards

- Cherry (C): 10 credits
- Lemon (L): 20 credits
- Orange (O): 30 credits
- Watermelon (W): 40 credits

### Cheating Logic

The server implements dynamic difficulty adjustment based on player credits:

#### Low Credits (< 40)

- **Behavior**: Truly random rolls
- **Reason**: Give players a fair chance when they're down

#### Medium Credits (40-60)

- **Behavior**: 30% chance to re-roll winning combinations
- **Implementation**: When player wins, server rolls a 30% chance. If true, re-rolls the result
- **Effect**: Moderate house advantage

#### High Credits (> 60)

- **Behavior**: 60% chance to re-roll winning combinations
- **Implementation**: When player wins, server rolls a 60% chance. If true, re-rolls the result
- **Effect**: Strong house advantage to prevent runaway wins

### Session Management

- Sessions are stored in memory
- Each session has a unique UUID
- Initial credits: 10
- Roll cost: 1 credit per spin
- Sessions become inactive after cash out

## 🏗️ Architecture

```
src/
├── main.ts              # Application entry point
├── app.module.ts        # Root module
└── game/
    ├── game.module.ts      # Game feature module
    ├── game.controller.ts  # API endpoints
    ├── game.service.ts     # Business logic
    └── game.types.ts       # TypeScript types
```

## 🔧 Configuration

- **Port**: 3001 (configurable in `main.ts`)
- **CORS**: Enabled for all origins (development)

## 🧪 Testing

The implementation focuses on core functionality. The cheating logic ensures:

- Players can win in the short term
- House maintains long-term advantage
- Game remains engaging and fair-feeling

## 📝 Notes

- Session storage is in-memory (resets on server restart)
- No authentication required (sessions identified by UUID)
- Server is stateful and authoritative for all game logic

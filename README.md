# 🎰 Casino Jackpot - Monorepo

A full-stack slot machine game built with React.js and Nest.js in a monorepo structure. This project implements a casino slot machine where the house always has the advantage through server-side mechanics.

## 📋 Project Structure

```
casino-jackpot-monorepo/
├── packages/
│   ├── client/          # React.js frontend (Vite)
│   └── server/          # Nest.js backend
├── package.json         # Workspace configuration
└── README.md
```

## 🎮 Features

### Client-Side (React.js)

- Clean, modern slot machine UI with 3 reels
- Staggered symbol reveal animation (1s, 2s, 3s delays)
- Real-time credit tracking
- Responsive design with beautiful gradient styling
- Start game, spin, and cash out functionality

### Server-Side (Nest.js)

- Session-based game state management
- Dynamic cheating mechanics:
  - **< 40 credits**: Truly random rolls
  - **40-60 credits**: 30% chance to re-roll winning combinations
  - **> 60 credits**: 60% chance to re-roll winning combinations
- RESTful API endpoints
- CORS enabled for local development

### Game Rules

- Initial credits: **10**
- Cost per spin: **1 credit**
- Win condition: Match all 3 symbols

**Rewards:**

- 🍒 Cherry (C): 10 credits
- 🍋 Lemon (L): 20 credits
- 🍊 Orange (O): 30 credits
- 🍉 Watermelon (W): 40 credits

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. Clone the repository and navigate to the project directory

2. Install all dependencies (root + workspaces):

```bash
npm install
```

### Running the Application

#### Option 1: Run both client and server concurrently

```bash
npm run dev
```

This will start:

- Backend server on `http://localhost:3001`
- Frontend client on `http://localhost:3000`

#### Option 2: Run separately

**Terminal 1 - Backend:**

```bash
npm run server
```

**Terminal 2 - Frontend:**

```bash
npm run client
```

### Building for Production

Build all packages:

```bash
npm run build
```

Build specific workspace:

```bash
npm run build --workspace=packages/client
npm run build --workspace=packages/server
```

## 🔧 API Endpoints

### POST `/game/start`

Start a new game session

- Returns: `{ sessionId: string, credits: number, active: boolean }`

### GET `/game/session/:sessionId`

Get current session state

- Returns: `{ sessionId: string, credits: number, active: boolean }`

### POST `/game/roll`

Perform a spin

- Body: `{ sessionId: string }`
- Returns: `{ symbols: string[], won: boolean, reward: number, credits: number, sessionId: string }`

### POST `/game/cashout`

Cash out and end the session

- Body: `{ sessionId: string }`
- Returns: `{ sessionId: string, finalCredits: number, profit: number }`

## 🎯 Implementation Details

### Server-Side Cheating Logic

The server implements a sophisticated cheating mechanism to ensure the house advantage:

1. **Low Credits (< 40)**: Players enjoy fair, truly random spins
2. **Medium Credits (40-60)**: Server has a 30% chance to re-roll winning combinations
3. **High Credits (> 60)**: Server has a 60% chance to re-roll winning combinations

This ensures that while players can win in the short term, the house maintains a long-term advantage.

### Client-Side Animation

When a spin is performed:

1. All symbols immediately show 'X' (spinning state)
2. First symbol reveals after 1 second
3. Second symbol reveals after 2 seconds
4. Third symbol reveals after 3 seconds
5. Win/loss message displays with updated credits

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **Backend**: Nest.js, TypeScript
- **Monorepo**: npm workspaces
- **Styling**: CSS3 with modern gradients and animations

## 📝 Development Notes

- The server maintains game sessions in memory (suitable for development)
- CORS is enabled for local development
- Sessions are identified by UUID
- All game logic is server-authoritative

## 🔮 Future Enhancements

- Persistent storage (database integration)
- User authentication and accounts
- Multiple slot machine variations
- Sound effects and enhanced animations
- Mobile-responsive touch controls
- Leaderboard and statistics

## 📄 License

This project is for educational purposes as part of a coding assignment.

---

**Note**: This implementation ensures the house always has an edge. Remember: In real casinos, the house always wins! 🎰

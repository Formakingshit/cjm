# 🎰 Casino Jackpot - Frontend

React.js frontend for the Casino Jackpot slot machine game.

## 📦 Installation

```bash
npm install
```

## 🚀 Running the Client

### Development mode (with hot reload)

```bash
npm run dev
```

Client runs on `http://localhost:3000`

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## 🎮 Features

### User Interface

- Modern, gradient-based design
- Minimalistic 3-reel slot machine
- Real-time credit display
- Responsive button states
- Win/loss messaging

### Animations

- **Spinning State**: All reels show 'X' character with shake animation
- **Staggered Reveal**:
  - 1st reel reveals after 1 second
  - 2nd reel reveals after 2 seconds
  - 3rd reel reveals after 3 seconds
- Smooth transitions and hover effects

### Game Flow

1. **Start Screen**: Welcome message with rewards information
2. **Active Game**: Slot machine with spin and cash out buttons
3. **Spinning**: Visual feedback with disabled controls
4. **Results**: Clear win/loss messaging with updated credits
5. **Cash Out**: Return to start screen with final results

## 🎨 Symbols

The slot machine uses letter-based symbols:

- **C** - Cherry 🍒 (10 credits)
- **L** - Lemon 🍋 (20 credits)
- **O** - Orange 🍊 (30 credits)
- **W** - Watermelon 🍉 (40 credits)
- **X** - Spinning state

## 🏗️ Component Structure

```
src/
├── main.tsx                    # Application entry point
├── App.tsx                     # Main application component
├── App.css                     # Application styles
├── index.css                   # Global styles
├── types.ts                    # TypeScript type definitions
├── api.ts                      # API client functions
└── components/
    ├── SlotMachine.tsx         # Slot machine display component
    └── SlotMachine.css         # Slot machine styles
```

## 🔌 API Integration

The client connects to the backend API at `http://localhost:3001`:

### API Functions

- `api.startGame()` - Initialize new game session
- `api.roll(sessionId)` - Perform a spin
- `api.cashOut(sessionId)` - End session and cash out

### State Management

- Uses React hooks (`useState`) for state management
- Session ID stored in component state
- Real-time credit tracking
- Spinning state prevents multiple simultaneous spins

## 🎯 User Experience

### Visual Feedback

- Disabled buttons during spins
- Clear credit balance display
- Color-coded buttons (purple for spin, green for cash out)
- Informative messages for all game events

### Error Handling

- Graceful error messages
- Button disabling prevents invalid actions
- Game over detection when credits reach 0

### Responsive Design

- Centered layout
- Mobile-friendly sizing
- Modern card-based UI
- Gradient backgrounds

## 🛠️ Technology Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: CSS3 (no external libraries)
- **HTTP Client**: Fetch API

## 📝 Development Notes

- Built with functional components and hooks
- Type-safe with TypeScript
- No external UI libraries (pure CSS)
- Optimized for modern browsers
- Hot module replacement in development

## 🎨 Styling

The UI features:

- Purple/violet gradient theme
- Smooth animations and transitions
- Modern card-based design
- Accessible button states
- Clear visual hierarchy

## 🔮 Future Enhancements

- Sound effects for spins and wins
- More elaborate animations
- Symbol images instead of letters
- Mobile touch gestures
- Settings panel for customization
- Animation speed controls

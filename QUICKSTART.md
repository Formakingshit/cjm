# 🚀 Quick Start Guide

Get the Casino Jackpot game running in 3 simple steps!

## Step 1: Install Dependencies

Open your terminal in the project root and run:

```bash
npm install
```

This will install all dependencies for both the client and server packages.

## Step 2: Start the Application

Run both client and server together:

```bash
npm run dev
```

**Or** start them separately in two terminals:

**Terminal 1 - Backend:**

```bash
npm run server
```

**Terminal 2 - Frontend:**

```bash
npm run client
```

## Step 3: Play the Game!

Open your browser and navigate to:

```
http://localhost:3000
```

## 🎮 How to Play

1. **Start Game** - Click "Start Game (10 Credits)" to begin
2. **Pull Lever** - Click "Pull Lever (1 Credit)" to spin the slots
3. **Watch** - Symbols reveal one by one (1s, 2s, 3s delays)
4. **Win** - Match 3 symbols to win credits!
5. **Cash Out** - Click "Cash Out" when you want to end the game

## 🎯 Winning Combinations

Match 3 of the same symbol:

- **C C C** → Cherry: +10 credits
- **L L L** → Lemon: +20 credits
- **O O O** → Orange: +30 credits
- **W W W** → Watermelon: +40 credits

## 💡 Tips

- Each spin costs 1 credit
- You start with 10 credits
- Try to build up your credits and cash out before losing them all!
- The house has an advantage, especially if you're winning big 😉

## 🛠️ Troubleshooting

### Port Already in Use?

**Backend (port 3001):**
Edit `packages/server/src/main.ts` and change the port number.

**Frontend (port 3000):**
Edit `packages/client/vite.config.ts` and change the server port.

### Dependencies Not Installing?

Make sure you have Node.js v18+ and npm v9+ installed:

```bash
node --version
npm --version
```

### CORS Errors?

Make sure the backend is running on port 3001 and has CORS enabled (it should be by default).

## 📚 More Information

- See `README.md` for detailed documentation
- See `packages/server/README.md` for backend details
- See `packages/client/README.md` for frontend details

---

**Enjoy the game! 🎰**

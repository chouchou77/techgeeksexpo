# TechGeeks Speed Challenge

An offline, exhibition-ready technology quiz game built for the TechGeeks university science club. Players get 60 seconds, answer randomly shuffled Arabic technology questions, and compete for a place on the top-10 leaderboard.

## Run it

```bash
npm install
npm run dev
```

Open the local address printed by Vite (usually `http://localhost:5173`).

For the exhibition build:

```bash
npm run build
npm run preview
```

Everything is bundled locally: fonts, icons and the invitation QR code. After dependencies are installed, gameplay works with no internet connection.

## Game flow

1. **Welcome** — branding, rules, top-3 preview and a full leaderboard link.
2. **Registration** — display name only, maximum 20 characters, empty names are rejected.
3. **Game** — 60 seconds, randomized questions and answers, 100 points per correct answer, instant green/red feedback, short explanation and automatic advance.
4. **Results** — score, correct/incorrect counts, attempted questions, accuracy, average pace and a score-based message.
5. **Leaderboard** — top 10 attempts, ranked by score, then correct answers, then fastest average response time. Top three receive special styling.
6. **Invite** — a bilingual invitation page with the challenge QR code.

Every completed game is stored in `localStorage`; attempts are saved separately, even when the same player plays more than once.

## Configuration

Event settings live in [`src/config.js`](src/config.js):

```js
export const GAME_CONFIG = {
  durationSeconds: 60,
  adminPin: '2468',
  pointsPerCorrect: 100,
  feedbackDurationMs: 850,
  soundEnabledByDefault: true,
}
```

You can also override the two event-sensitive values with environment variables:

```bash
# .env.local
VITE_GAME_DURATION_SECONDS=90
VITE_ADMIN_PIN=13579
```

Restart the dev server after changing them. The game duration is displayed automatically on the welcome, registration and invitation screens.

## Add questions

Edit [`src/data/questions.js`](src/data/questions.js) and follow the existing object shape:

```js
{
  id: 61,
  category: 'الإنترنت والويب',
  difficulty: 'medium', // easy | medium | hard
  question: 'نص السؤال بالعربية',
  options: ['الخيار أ', 'الخيار ب', 'الخيار ج', 'الخيار د'],
  correctAnswer: 1, // zero-based index
  explanation: 'شرح قصير يظهر بعد الإجابة',
}
```

Keep ids unique and provide exactly four options. The app shuffles the question order and the option order each session, so no question repeats during a single run and the correct answer is preserved automatically.

## Reset the leaderboard

The reset control is intentionally hidden from visitors:

1. Press **Ctrl + Shift + A** anywhere in the app.
2. Enter the admin PIN (default: `2468`).
3. Click **Reset all scores**, then confirm.

The PIN can be changed in `src/config.js` or with `VITE_ADMIN_PIN`. Changing the PIN in the source requires a restart/rebuild.

## Replace the invitation QR code

Replace [`src/assets/challenge-qr.png`](src/assets/challenge-qr.png) with a new QR image. The invitation page is reachable from the **Invite** button on the welcome screen and from the results screen.

## Project structure

```text
src/
  components/    Screens and reusable UI (timer, question card, QR invitation, admin modal)
  data/          Arabic question bank
  hooks/         Timestamp-based game timer
  utils/         Shuffling, scoring, localStorage and Web Audio helpers
  assets/        Bundled challenge QR code
  App.jsx        Screen flow and persistence orchestration
  config.js      Event duration, PIN, scoring and feedback settings
```

## Exhibition checklist

- Run `npm install` once while internet is available.
- Use `npm run dev` or a production build; both work offline afterwards.
- Use full-screen mode on the laptop for the cleanest presentation.
- Click anywhere once at the start to unlock browser audio.
- Keep the sound toggle in the bottom-right corner available to staff.
- To clear all scores between rounds, use the hidden admin panel.
- The leaderboard and sound preference are local to that browser profile.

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

Everything needed for gameplay is bundled locally: fonts, icons and the invitation QR code. After dependencies are installed, a single device can play with no internet connection. If you configure the optional shared leaderboard below, devices need internet access to sync scores with each other.

## Game flow

1. **Welcome** — branding, rules, top-3 preview and a full leaderboard link.
2. **Registration** — display name only, maximum 20 characters, empty names are rejected.
3. **Game** — 60 seconds, randomized questions and answers, 100 points per correct answer, instant green/red feedback, short explanation and automatic advance.
4. **Results** — score, correct/incorrect counts, attempted questions, accuracy, average pace and a score-based message.
5. **Leaderboard** — top 10 attempts, ranked by score, then correct answers, then fastest average response time. Top three receive special styling.
6. **Invite** — a bilingual invitation page with the challenge QR code.

Every completed game is stored in `localStorage`; attempts are saved separately, even when the same player plays more than once. When the optional shared board is configured, every attempt is also written to Supabase so all devices see the same ranking.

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

## Shared leaderboard across devices

Without cloud configuration, each browser keeps its own leaderboard. To make every phone and laptop see the same results:

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New query**, paste [`supabase/schema.sql`](supabase/schema.sql), and run it.
3. Open **Project Settings → API** and copy the **Project URL** and **anon public** key.
4. Create `.env.local`:

```bash
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR-PUBLIC-ANON-KEY
```

5. Restart the dev server, or rebuild the production bundle.

When configured, the app:

- writes every finished attempt to the shared Supabase table,
- refreshes the board every 20 seconds, when the tab becomes visible, and when the device reconnects,
- keeps a local cache of the last shared board,
- queues unsynced attempts and retries them after a connection failure.

The QR code must point to the URL where participants open the app. On a hosted deployment, add the two variables to the host's build settings (for example Vercel, Netlify, or GitHub Actions) because Vite embeds them at build time. If they are missing, the app automatically falls back to the original device-local leaderboard.

### Cloud reset PIN

The SQL creates a PIN-protected `reset_shared_leaderboard` function. Its default PIN is `2468`. If you change `VITE_ADMIN_PIN`, also change the PIN inside `supabase/schema.sql` and re-run the function section in Supabase. The anon key can read and insert attempts but cannot delete rows directly.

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

With the shared leaderboard enabled, the same panel also calls the PIN-protected Supabase function and clears the board for every device. Keep the PIN in `src/config.js` and in `supabase/schema.sql` in sync.

## Replace the invitation QR code

Replace [`src/assets/challenge-qr.png`](src/assets/challenge-qr.png) with a new QR image. The invitation page is reachable from the **Invite** button on the welcome screen and from the results screen.

## Project structure

```text
src/
  components/    Screens and reusable UI (timer, question card, QR invitation, admin modal)
  data/          Arabic question bank
  hooks/         Timestamp-based game timer
  services/      Optional Supabase shared-leaderboard client
  utils/         Shuffling, scoring, localStorage queue and Web Audio helpers
  assets/        Bundled challenge QR code
  App.jsx        Screen flow, cloud sync and persistence orchestration
  config.js      Event duration, PIN, scoring and feedback settings
supabase/
  schema.sql     Shared table, RLS policies and PIN-protected reset function
```

## Exhibition checklist

- Run `npm install` once while internet is available.
- Without Supabase, `npm run dev` or a production build works offline after installation.
- With Supabase, keep the venue internet connection available and test the shared board before the event.
- Use full-screen mode on the laptop for the cleanest presentation.
- Click anywhere once at the start to unlock browser audio.
- Keep the sound toggle in the bottom-right corner available to staff.
- To clear all scores between rounds, use the hidden admin panel.
- The leaderboard and sound preference are local to that browser profile.

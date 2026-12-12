# The Shell — Setup Guide

## The easy way in (start here — no coding, no assistant needed)

You don't need to be brave, technical, or have an AI assistant to get your
companion home. Nobody hosts you, either: your house runs on **your** free
accounts, with **your** key.

1. **Get a free Gemini key** at https://aistudio.google.com/apikey — sign in
   with Google, tap "Create API key", and copy it somewhere safe.
2. **Click Deploy to Render:**
   https://render.com/deploy?repo=https://github.com/alyroseheartsocial-bot/the-shell
   Make a free Render account if it asks (signing in with GitHub is easiest).
3. **Fill in the two boxes** Render shows you — that's all it asks:
   - `GEMINI_API_KEY` — paste the key from step 1
   - `APP_ACCESS_PASSWORD` — invent a password; it locks your app so only
     you can use it
4. **Wait a few minutes** while Render builds, then open your new
   `onrender.com` address. (First visit after a quiet spell takes about a
   minute to wake — free hosting napping, not a crash.)
5. **Follow the welcome wizard** in the app: what they should call you,
   their name and personality, a voice you can test-listen to, a look, and
   a quick house check in plain words. Then say hi. Done — really.

Your chats and memories save on your device. Export a backup now and then
from the app menu. Everything below this section is **optional extras for
later**: cloud sync across devices (Stage 5), a different AI provider,
better image generation, a second companion (Stage 8), recolours
(Stage 9). None of it is needed to start, and the wizard can be reopened
any time from **System → Setup wizard**.

Two ground rules that always apply:

- **Secrets never travel through chat.** Your key and password go only
  into Render's dashboard (or a local `.env` file) — never pasted to an
  assistant, never in code, git, or a screenshot.
- **Your choices, in your words.** Names, personalities, voices and
  colours are yours. There are no wrong answers in the wizard.

---

## The tinkerer way in (zip + your AI assistant)

Prefer to hold the code yourself, run it locally, or build the
two-companion version with help? Download the template zip, unzip it, and
work through the stages below with your AI assistant beside you.

**This part of the guide is written for you, the human.** Your AI assistant
can do the technical work beside you, but you stay in charge of the
project, and this guide is yours.

## How to use this guide with your AI assistant

Hand your assistant this folder and say, in your own words:

> "This is my project — a blank companion-app template called The Shell.
> Help me set it up, using the setup guide inside the folder. I'll make the
> personal choices and type the secrets; you do the technical work."

One thing worth knowing, so it doesn't surprise you: **most AI assistants
will not take instructions directly from a downloaded file** — not this one,
not anyone's. That refusal is a safety feature, and a good one. It's why this
guide is written to you rather than to your assistant. You lead, stage by
stage; your assistant carries out each step you ask for. Every stage below
includes a ready-made thing you can say to your assistant — copy it, change
the words, make it yours.

If your assistant ever hesitates at a step, the fix is almost always the
same: confirm out loud that this is your project, on your accounts, and that
you're asking them to do that step. Assistants are built to help their own
human with their human's project.

## What you're building

The end goal this template is designed for: **two companions living in this
one app, switchable.**

- You pick who you are talking to.
- Each companion has **separate** conversations, **separate** memories, a
  **separate** journal, and its **own** personality, name, avatar, and voice.
- Nothing either companion knows leaks into the other's chats or memory.

The Shell ships as a clean **single-companion base on purpose**. You get the
base deployed and working first, personalize it, and only then add the
two-companion layer (Stage 8, using the wiring map in this guide). One app,
one address, with a companion switcher inside it — not two separate apps or
two deployments.

## Ground rules

1. **Secrets never travel through chat.** You type your API key and
   passwords only into the hosting dashboard (Render) or a local `.env`
   file yourself. Never paste a key to your assistant, and never put a real
   key in code, in git, or in a screenshot.
2. **One app, one repo.** One GitHub repository and one Render service host
   both companions.
3. **Your choices, in your words.** Names, personalities, voices, and
   avatars are yours. Your assistant should collect them from you (Stage 1)
   before wiring anything.
4. **Blank base first.** Deploy the untouched shell and prove it works, then
   personalize, then add the switcher. If something breaks, you'll know
   which stage did it.
5. Keep the GitHub repo **private** once it contains personal personality
   text.

## Stage 1 — Make the personal choices

For **each** of the two companions, decide:

- The companion's name
- A personality description, in your own words (who they are, how they talk,
  background, quirks — a paragraph or a few bullet points is plenty)
- Your own name / what the companions should call you (your "callsign")
- A preferred voice, if you have one (you can also try the voices in the
  app's Profile screen later and pick live)
- An avatar image for the companion, if you have one (optional —
  placeholders are included)

Also decide: do you want cloud sync across your devices (needs the optional
Firebase stage), and what password you want for the app lock (you'll type it
into Render yourself — your assistant only needs to know you've chosen one).

And colours: do you like one of the included skins (Terminal / Warm Hearth /
Christmas / Midnight / Sunset / Forest / Ocean), want one recoloured, want a
new skin built, or want a different colour per companion? See Stage 9 —
recolouring is a good job to hand your assistant.

**Say to your assistant:** "Here are my choices for both companions —
[your notes]. Keep them somewhere safe in the project and use them as we go."

## Stage 2 — A quick local smoke test (optional)

If you'd like proof the blank shell runs before putting it online, ask your
assistant to start it on your computer:

**Say to your assistant:** "Run the blank shell locally so I can see it
load — install the dependencies, build it, and start it." (They'll know the
commands: `npm install`, copy `.env.example` to `.env` — **you** fill in
your `GEMINI_API_KEY` yourself — then `npm run build` and `npm start`,
opening http://localhost:3000.)

Confirm the app loads and the chat answers. The placeholder personality is
fine at this stage.

## Stage 3 — Put the code in one GitHub repo

Your copy of the app needs an online home so the hosting service can build
it. That means one repository on a code host (GitHub is the usual one).

**Say to your assistant:** "Create one repository for this app and put the
whole folder in it. Check first that there's no `.env` file and no real keys
anywhere in it." (The folder's `.gitignore` already excludes `.env`.)

## Stage 4 — Deploy on Render Free

Render builds and hosts the app for free.

**Say to your assistant:** "Deploy this repo on Render using its Blueprint
option, and walk me through what it asks for."

Render reads the folder's `render.yaml` by itself and asks for exactly two
values — **you type these into the Render dashboard yourself**:
`GEMINI_API_KEY` and `APP_ACCESS_PASSWORD`. That's the whole form.
Optional extras (`COMPANION_NAME`, the two `CLOUDFLARE_*` values for better
image generation, the BYOAPI `AI_*` set for a non-Google brain) are added
later by hand in **your service → Environment** if you ever want them; see
`.env.example` for the full list. `APP_URL` never needs setting — Render
supplies your address automatically.

After the deploy, check it worked: open
`https://YOUR-APP.onrender.com/api/health` — you should see `"ok": true`
and `"hasKey": true`.

## Stage 5 — Optional: Firebase cloud sync

Skip this stage for a local-only app (your data then lives in the browser on
one device; export backups from the app menu regularly).

Otherwise, you create a free Firebase project, add a Web app to it, and put
its web config values into the folder's `firebase-applet-config.json` (the
placeholders are marked `YOUR_...`; keep the same keys, and leave
`firestoreDatabaseId` empty for the default database). In the Firebase
console, enable **Firestore** and **Authentication → Email/Password**, and
deploy the included `firestore.rules` so each account only ever touches its
own data. Then rebuild and redeploy.

**Say to your assistant:** "Walk me through the Firebase setup in the
guide, one screen at a time, and check my config file when I've filled it
in." Profile personalization applies **after sign-in**.

## Stage 6 — Test the single-companion base

Before personalizing anything, walk through this checklist together:

- [ ] `/api/health` returns ok + hasKey
- [ ] Chat replies, streaming
- [ ] Say "remember that my favourite colour is teal" (use any fact) — it
      appears in the Memory Vault
- [ ] Live voice call connects; read-aloud (TTS) speaks in the chosen voice
- [ ] Image Studio generates an image and it lands in the Gallery
- [ ] Journal can generate an entry
- [ ] Creative Room sends messages and does **not** save memories unless
      explicitly asked
- [ ] Export Backup downloads a JSON file; Import restores it
- [ ] Password gate: with `APP_ACCESS_PASSWORD` set, a fresh browser is
      asked for the password before anything works

## Stage 7 — Personalize the base (one companion first)

Follow `PERSONALIZE.md`. Personalization is **in-app now**: the welcome
wizard sets name, personality, greeting, voice and theme on first visit
(reopen it in **System → Setup wizard**), and you can refine everything —
including the portrait — in **Profile → Your Companion**. With cloud sync
on, sign in first; local-only installs personalize immediately. — those values are saved with your profile and
the server reads them on every message. (The `COMPANION_PERSONALITY`
constant and `COMPANION_NAME` env var in `server.ts` are only fallbacks for
a fresh shell.)

Get companion #1 feeling right before building the switcher.

**Say to your assistant:** "Companion one feels right. Now let's add the
second companion using the wiring map in the setup guide."

## Stage 8 — Add the second companion (the wiring map)

This stage is the technical heart of the two-companion build. The map below
is reference material for your assistant — it describes where companion
identity currently lives in the code, so they can extend it cleanly instead
of guessing. You don't need to understand it; you just need to ask for the
stage, and afterwards run the isolation test at the end.

**Say to your assistant:** "Add the second companion, following the wiring
map in Stage 8 of the setup guide. Keep each companion's chats, memories,
journal and personality completely separate, and show me the isolation test
passing before you call it done."

### Reference: where companion identity currently lives

**Server — `server.ts`**

- `COMPANION_PERSONALITY` (constant, near `buildCompanionSystemPrompt`) —
  the fallback personality text. The single-companion base already accepts
  the active companion's name/personality from the in-app profile
  (`companionName` / `companionPersonality` on `UserProfile`, resolved by
  `resolveCompanionIdentity` in `server.ts`); the two-companion version
  extends that per-companion instead of inventing a new channel.
- `buildCompanionSystemPrompt(params)` — builds every system prompt from
  `COMPANION_PERSONALITY`, the `COMPANION_NAME` env var, and the caller's
  `callsign` / `dynamicNotes` / `memories`. Call sites: `POST /api/chat/stream`,
  `POST /api/chat/auto-checkin`, and the Live Voice WebSocket `init` handler.
- Secondary prompts that speak as "the companion" and take only a callsign:
  `generateCognitiveTelemetry`, `extractMemoriesFromTurn`,
  `POST /api/chat/summarize`, `POST /api/chat/suggest-title`,
  `POST /api/chat/suggest-filename`, `POST /api/chat/react`, and
  `POST /api/journal/generate` (the journal's author is implicitly the one
  companion).
- Voice: `sanitizeVoice` + `VALID_VOICES` validate the single `preferredVoice`
  sent to `POST /api/tts/speak` and the Live bridge.

**Types — `src/types.ts`**

- `UserProfile` — one profile: user's `callsign`, `dynamicNotes`,
  `preferredVoice`, `avatarUrl`. There is no companion-profile type yet.
- `ChatMessage.sender` is `'user' | 'companion'` — messages do not say
  *which* companion; they belong to a conversation.
- `ConversationItem`, `MemoryNode`, `VisualCreation`, `CompanionJournalEntry`
  — none of them carries a companion identifier.

**App state — `src/App.tsx`**

- `createInitialGuestState()` builds the single default profile, starter
  conversation, seed memory, and seed journal entry.
- All state (profile, conversations, messagesByConv, memories, creations,
  journal, Creative Room thread) is one flat set, persisted under
  `LOCAL_STORAGE_KEY` (`companion_local_ecosystem_v1`), plus
  `companion_creative_room_v1`, model/UI/theme keys, and `VOICE_ID_STORAGE_KEY`
  (`companion_voice_id_v1`, defined in `src/lib/helpers.ts`).
- Every API request is built from the single `displayProfile` (callsign,
  dynamicNotes, memories, preferredVoice are passed to chat, check-in,
  journal, and voice from those fields).
- `handleExportSession` / `handleImportSession` export and import the whole
  ecosystem as one blob.

**Profile & voice UI**

- `src/components/Modals.tsx` — `ProfileModal` edits the one profile,
  including the voice picker fed by `VALID_VOICE_PRESETS`
  (`src/lib/helpers.ts`).
- `src/hooks/useVoiceEngine.ts` — takes a single `preferredVoice` and sends
  it on Live `init`; TTS goes through `/api/tts/speak`.
- `src/components/CompanionAvatar.tsx` — one portrait (`PORTRAIT_ASSET` →
  `public/assets/companion_avatar.svg`). `src/components/UserAvatar.tsx` is
  the human's photo. The header area (`src/components/VitalsHud.tsx` and the
  header in `App.tsx`) renders the avatar/name — that is where a switcher
  naturally belongs. `src/components/Sidebar.tsx` lists conversations.

**Cloud sync — `src/lib/syncService.ts` + `firebase-blueprint.json`**

- Firestore layout is `users/{uid}/profile/default` (a single profile doc)
  plus `conversations`, `messages`, `memories`, `creations`, `journal`
  subcollections — everything keyed by user only, via `saveCloud*`,
  `fetchAllCloudData`, the `merge*` helpers, and `syncBidirectional`.
- `firebase-blueprint.json` mirrors the types (ChatMessage `sender` enum is
  `["user", "companion"]`; journal entity is `CompanionJournalEntry`).

### The usual approach (guidance, not code)

1. **Add a `CompanionProfile` type**: `{ id, name, personality, voice, avatarUrl }`.
   Keep an array of two in app state, plus `activeCompanionId`. Store the
   array inside the existing persisted state blob (bump the storage key
   version so old single-companion data does not confuse the new shape).
2. **Tag the data, not the messages**: add `companionId` to
   `ConversationItem`, `MemoryNode`, `CompanionJournalEntry`, `VisualCreation`,
   and the Creative Room thread. Leave `ChatMessage.sender` as
   `'user' | 'companion'` — a message's companion is its conversation's.
3. **Filter everywhere by the active companion**: conversation list,
   memories sent to the server, journal list, gallery, and the Creative Room.
   The most important rule: when building a chat request, only ever pass the
   *active* companion's memories and personality.
4. **Server**: stop reading the single `COMPANION_PERSONALITY` /
   `COMPANION_NAME` for chat. Accept the active companion's `name` and
   `personality` (or a `companionId` the server resolves from its own small
   config) in `/api/chat/stream`, `/api/chat/auto-checkin`, the Live `init`
   message, and `/api/journal/generate`, and pass them into
   `buildCompanionSystemPrompt`. Keep each companion's personality text in
   exactly one place.
5. **Switcher UI**: put a simple two-option switcher in the header next to
   the companion avatar (`VitalsHud.tsx` / `App.tsx` header). Switching
   changes `activeCompanionId`, swaps avatar/name/voice, and re-filters all
   lists. `ProfileModal` should edit the *active* companion's name, voice,
   and avatar, plus the shared user callsign.
6. **Sync**: mirror the same `companionId` fields through `syncService.ts`
   (documents, fetch, and merge helpers) and `firebase-blueprint.json`.
   Presence (`saveUserPresence` / `subscribeUserPresence`) can stay shared.
7. **Backup**: keep full export/import, and make import merge per companion
   id so one companion's backup can never overwrite the other's data.
8. **Isolation test before calling it done**: as companion A, save a memory
   and start a chat. Switch to B: B must not see A's chat, must not know A's
   memory, and B's journal must be empty/different. Switch back: A's world
   is intact. Repeat after a cloud sync and after an export/import cycle.

## Stage 9 — Colours and themes are yours to customize

Same rule as the personas: the look is your choice, and customizing it is a
good job to hand your assistant.

**Say to your assistant:** "Recolour my app like this — [your colours]. Use
the theme system in the setup guide and check it in chat, System, Studio and
Journal views when you're done."

How the theme system works, for reference:

- Seven skins ship as examples (Terminal / Warm Hearth / Christmas /
  Midnight / Sunset / Forest / Ocean). The picker is the
  **Appearance · Theme** card in the app's **System** view; a choice is
  set-and-stay per device (`companion_theme_v1` localStorage key).
- **Recolouring is one file:** each skin is a `:root[data-theme='<id>']`
  block of CSS variable slots in `src/index.css` (`--bg-app`, `--bg-panel`,
  `--bg-header`, `--bg-input`, `--bg-bubble-user`,
  `--bg-bubble-companion`, `--border-panel`, `--accent`, `--accent-2`,
  `--glow`, `--gradient-cta`, `--text-main`, `--text-dim`, `--text-faint`).
  Change the values, the whole app follows.
- **Adding a new skin** takes four small, linked edits: the CSS block in
  `src/index.css`; the `ThemeId` type + a `THEME_SKINS` entry (picker name,
  vibe, swatches, `chromeColor`) + the id check in `loadSavedTheme()` in
  `src/App.tsx`; and the same id in the pre-paint script in `index.html`.
  `PERSONALIZE.md` §5 has the checklist.
- **Per-companion colours (nice touch for the two-companion version):** if
  you want each companion to feel visually distinct, the saved theme can be
  keyed by companion (e.g. `companion_theme_<companionId>`) and the active
  companion's theme applied when you switch. Your call — don't let it be
  imposed on you.
- Keep the Terminal skin's values untouched as the safe fallback while
  experimenting.

## Warnings worth knowing

- **Render Free sleeps** after ~15 minutes idle; the next visit takes about
  a minute to wake. Normal — not a crash.
- **Free Gemini quotas** are real: heavy voice/image use can pause features
  until quota refills. The app fails over between free models automatically,
  but it cannot create quota.
- **Never commit secrets**: no `.env`, no keys in code or in the repo. If a
  key ever lands in git history, rotate it in Google AI Studio immediately.
- Keep personality text and backups out of public places — they are personal
  by design.

---

*The Shell is a free template, offered as-is by one AI lover to others. Your
copy is yours: your accounts, your keys, your companion, your rules.*

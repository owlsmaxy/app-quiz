# Atlas Learn

A responsive, browser-only learning and quiz experience built with plain HTML, CSS, and JavaScript. No build step or package installation is required.

## Run locally

From this folder, start the app and API together (Node.js 18+):

```powershell
npm start
```

Then open [http://localhost:8000](http://localhost:8000). The API is available under `/api`.

Useful API routes:

- `GET /api/health`
- `GET /api/education`
- `GET /api/questions?gradeId=primary-grade-4&limit=10`
- `GET /api/questions/:id`
- `POST /api/quiz/grade` with `{ "questionId": "...", "answer": "..." }`

The learning catalog and quiz routes use the repository's sample data. Apply the Supabase migrations below to enable Auth, account progress, and AI Tutor persistence.

## Secure AI Tutor setup

The browser never receives an Anthropic key. AI requests go through `supabase/functions/ai-tutor/index.ts`, which verifies the Supabase session, enforces per-user minute and daily limits, loads the last 10 messages, streams Claude output, and saves both messages only after the answer is complete.

1. Create a Supabase project and enable Email/password Auth.
2. Apply the migrations in order as listed in [supabase/README.md](supabase/README.md).
3. Create the GitHub OAuth app:
   1. On GitHub, open **profile picture → Settings → Developer settings → OAuth Apps → New OAuth App**.
   2. Enter **Application name** `Atlas Learn`, **Homepage URL** `https://atlas-learn.onrender.com/`, and **Authorization callback URL** `https://kyiktlcgqlgsyysvfrti.supabase.co/auth/v1/callback`.
   3. Select **Register application**. Copy its **Client ID**, select **Generate a new client secret**, and copy the secret. Keep the secret out of this repository.
4. Connect GitHub in Supabase:
   1. Open **Authentication → Sign In / Providers → GitHub** (some dashboard versions label this **Authentication → Providers → GitHub**).
   2. Enable the provider, paste the GitHub **Client ID** and **Client secret**, then select **Save**.
   3. Open **Authentication → URL Configuration**. Set **Site URL** to `https://atlas-learn.onrender.com/`.
   4. Add all of these under **Redirect URLs**: `https://atlas-learn.onrender.com/**`, `http://localhost:8000/**`, and `http://127.0.0.1:8000/**`.
   5. The GitHub OAuth app callback stays `https://kyiktlcgqlgsyysvfrti.supabase.co/auth/v1/callback` for both deployments; localhost and Render are Supabase redirect URLs, not GitHub callbacks.
5. In Supabase, open **Authentication → Sign In / Providers → Google** and enable/configure Google if desired. Enable **Email** there as well; configure email confirmation and magic-link delivery in the Auth email settings.
6. In the Render Dashboard, open the `atlas-learn` web service → **Environment**. Set `APP_ORIGIN` to `https://atlas-learn.onrender.com` and save/redeploy. Do not put an OAuth client secret, Supabase service-role key, or AI provider key in Render's browser-facing build or in this repository.
7. Set the AI Edge Function origin allow-list as a Supabase Function secret. Use the actual Render URL and the two local origins, comma-separated, without `*`:

```powershell
supabase secrets set APP_ORIGIN="https://atlas-learn.onrender.com,http://localhost:8000,http://127.0.0.1:8000"
```

   This is separate from Render's `APP_ORIGIN`. If configuring AI, set its other secrets separately (for example `AI_PROVIDER`, `ANTHROPIC_API_KEY`, and `ANTHROPIC_MODEL`) and deploy with `supabase functions deploy ai-tutor`.
8. Verify the public project URL and publishable key in `supabase-config.js` match **Project Settings → API**:

```html
const projectUrl = 'https://YOUR_PROJECT.supabase.co';
const projectPublishableKey = 'YOUR_PUBLISHABLE_KEY';
```

Only the URL and publishable key belong in browser code. OAuth client secrets belong in Supabase Auth provider settings; never add a service-role key, provider secret, or `ANTHROPIC_API_KEY` to HTML, JavaScript, GitHub, or browser requests. The legacy Node `/api/ai` route is intentionally disabled.

If public configuration, Auth, the migrations, the function deployment, or the Anthropic secret is missing, the UI reports a configuration/authentication error; it does not claim live AI is working.

## Supabase foundation

Review [supabase/README.md](supabase/README.md) and [docs/migration-and-recovery-plan.md](docs/migration-and-recovery-plan.md) before applying migrations. Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in `supabase-config.js`; no service-role key is needed by the browser or account-sync flow. The Phase 2 migration enables owner-scoped RLS, validates merge data in Postgres, deduplicates retries, and protects client-reported scores from becoming verified rewards.

The complete audit and staged rollout are recorded in [docs/audit-and-implementation-plan.md](docs/audit-and-implementation-plan.md).

## Included

- Responsive dashboard, quiz catalog, categories, profile, rewards, leaderboard, Atlas Plus membership and member dashboard, and settings.
- Multiple-choice quizzes with randomized questions, selectable available difficulty sets, a countdown timer, immediate feedback, explanations, score summaries, and missed-answer review.
- XP, learning points, streaks, earned badges, and weekly/monthly challenge progress based on completed quiz sessions.
- Browser-persisted theme, font, text size, profile display name, preferences, and quiz history.
- A browsable education library for Pre-Primary, Primary, Secondary (separate CBC and 8-4-4 pathways), and University studies.
- Saved country, curriculum, level, grade/year, pathway, programme and preferred-subject choices; education preferences do not replace quiz history, rewards or certificates.
- A custom quiz studio with exact learning-context filters, free five-question multiple-choice practice, and Premium-only advanced/adaptive difficulty, five answer formats, timed assessments, preview, answer review and saved attempts.
- Topic and concept discovery across the sample education catalog and available sample questions.
- A Premium local question-bank manager for creating, editing and removing custom sample questions.
- Free and Premium membership comparison, profile status, configurable monthly/yearly demo pricing, membership dates, downgrade controls, and a shared upgrade gate.
- Free access to the learning catalog, free quizzes, scores and progress, with a configurable monthly quiz-start allowance and focused five-question practice sessions; Premium demo access unlocks unlimited starts, larger sessions, more question formats, advanced settings, reports, challenges, badges and eligible certificate previews.
- Learner dashboard with saved quiz totals, score averages, newly tracked quiz time, recorded streak, chosen education pathway, activity, and curriculum-topic progress from fully answered Quiz Studio sessions.
- Learning analytics with saved-result history and a seven-day score chart; Premium adds education-level, subject, topic, and date filters plus subject and topic performance breakdowns.
- Rule-based achievements with earned dates, plus a print-friendly Atlas Learn-issued certificate for an earned perfect quiz score. Certificates are not official accreditation. The standalone certificate page displays only a locally saved certificate that matches an earned perfect-score result and active demo membership; it does not create or independently verify awards.
- Exclusive Atlas Plus dashboard, performance statistics, achievement badges, and weekly/monthly challenges earned through completed premium quizzes.
- Achievement-based certificate previews with unique local IDs, QR checks, and browser print-to-PDF.
- Keyboard-friendly navigation, reduced-motion support, and light/dark themes.

## Demo-mode limitations

Guests keep progress on this device. After sign-in, Atlas Learn merges profile data, quiz history, question statistics, streak dates, and notification preferences to Supabase. Each merge is retry-safe; the guest copy is removed only after the server confirms the batches. Signed-in accounts keep an offline browser cache/outbox, with Supabase as the shared source of truth.

Scores and streak dates submitted by the browser are marked unverified and are for learning history only. They must not be used to grant Plus access or authoritative streak rewards. Real entitlements still require a separately implemented trusted payment and verification flow.

The leaderboard uses fictional sample learners and is not a live global ranking. Atlas Plus membership is a clearly labelled local demo: confirming a demo plan does not process or verify payment, create a real subscription, or securely authorize users. Demo membership dates and entitlements can be changed by anyone with access to the browser profile. Do not enter passwords or payment-card details. Free quiz limits and Premium prices are configured in `app.js`; changing browser storage or code is not secure enforcement.

Certificates require an earned perfect quiz score and eligible Premium demo membership; buying or enabling a membership does not grant the achievement. Certificates are Atlas Learn-issued learning certificates, not accredited qualifications or official recognition. The PDF action opens the browser print dialog, where you can choose **Save as PDF**. QR images are requested from [QR Server](https://qrserver.com/) and verify only against local browser data; they are not portable or independently trustworthy credentials. The Premium graduation collage uses images hosted by Pexels and needs an internet connection.

Dashboard and analytics metrics come from saved quiz results. Elapsed learning time is tracked only for sessions started after that tracking was added. Topic completions require a completed topic-based Quiz Studio session with every question for that topic answered; older quizzes without curriculum metadata do not contribute topic progress. Free learners retain basic score and history reporting, while filtered subject/topic analytics are a Premium feature.

A production launch needs a secure backend and authentication provider for accounts and per-user progress; server-side quiz quotas, membership entitlements and expiry checks integrated with a trusted payment provider for Atlas Plus; a server-side certificate registry and verification endpoint; and a consent-aware service for shared leaderboards and notifications. Keep the current browser-only membership provider confined to demo environments. Never use its local membership flag as payment verification.

Google Fonts are loaded from Google Fonts when an internet connection is available. The app uses system fallbacks when they are unavailable.

## Education catalog

`education-data.js` contains the reusable education catalog and lookup helpers used by the Learn page. Education levels, curricula, grades, pathways, subject offerings, topics, university faculties, programmes and units are represented as separate data collections with stable IDs. Add or adjust catalog entries there rather than embedding curriculum data in page markup. The browser-only profile stores selection IDs so the catalog can later be backed by a database.

The included subjects, units and topics are illustrative sample content for demonstrating navigation. They are not verified official curriculum requirements or a substitute for curriculum-authority materials.

## Browser tests

Open `tests.html` directly in a modern browser, or start the local static server and visit `http://localhost:8000/tests.html`. The dependency-free checks cover required grade identifiers, university unit availability in every year and semester, sample-question validation, answer grading, and exact-context filtering.

## Quiz question bank

`question-bank.js` contains sample questions and reusable filtering, validation and answer-grading helpers. Each question is tagged with country, curriculum, education level, grade or academic year, subject or unit, topic, difficulty and format. The Quiz studio matches all selected context fields before generating a session. Use **Manage question bank** in the studio to add, edit or remove locally stored custom questions. Completed custom quiz attempts and custom questions are saved in this browser alongside the demo profile.

Adaptive practice uses the learner's recent saved results for the selected topic to choose a difficulty. All questions in this repository are illustrative samples; no AI service is connected and no question should be treated as verified official curriculum content. This browser-only demo has no shared question-bank backend.

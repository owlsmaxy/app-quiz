# Atlas Learn Supabase setup

Apply the migrations in order:

1. `migrations/20261119000100_atlas_learn_initial_schema.sql`
2. `migrations/20261119000200_ai_tutor_conversations.sql`
3. `migrations/20261120000100_account_progress_sync.sql`
4. `migrations/20261121000100_learning_library_content.sql`

Review each migration before applying it to the intended project. Use the Supabase SQL editor or the Supabase CLI after authenticating and linking the project. No service-role credentials belong in this repository.

Important security choices:

- Passwords remain in Supabase Auth; they are not copied into `public` tables.
- Subscription writes, achievement grants, and certificate issuance are server-controlled and revoked from browser roles.
- Premium visibility is checked against an active subscription row inside RLS.
- User-owned tables require `auth.uid()` ownership checks for both reads and writes.
- `merge_guest_progress` is an authenticated transaction. Stable client IDs make retries idempotent, and merge receipts are written in the same transaction as the rows.
- The account-progress migration uses repeatable DDL and can be re-run if its application status is uncertain. Check Supabase migration history before applying it again; do not drop tables to recover an interrupted rollout.
- Guest history remains in browser storage until every batch has a server receipt. Signed-in data also has a browser cache/outbox for offline recovery.
- The merge RPC validates score/count ranges and payload limits in Postgres. Since quiz questions and answer keys are currently delivered to the browser, imported scores and streak dates are still marked `verified = false`; they must never grant Plus access or trusted streak rewards. Authoritative grading requires a separate trusted server-side answer-key flow.
- `delete_my_learning_data` removes the user's Atlas Learn profile, quiz progress, notification preferences, achievements, certificates and AI conversations. It preserves the Supabase Auth login and any subscription record.

## GitHub OAuth callback values

The GitHub OAuth app callback is Supabase's callback, not the Render or localhost URL:

`https://kyiktlcgqlgsyysvfrti.supabase.co/auth/v1/callback`

Set the Supabase Auth site URL to `https://atlas-learn.onrender.com/`. Add these redirect URLs under **Authentication → URL Configuration**:

- `https://atlas-learn.onrender.com/**`
- `http://localhost:8000/**`
- `http://127.0.0.1:8000/**`

## Migration rollback notes

Before rolling back, export the user's account data. The Phase 2 migration is additive. To remove it, drop `merge_guest_progress(jsonb)`, `delete_my_learning_data()`, the `quiz_attempts_force_unverified` and `streaks_force_unverified` triggers, `keep_client_progress_unverified()`, the policies created by the migration, and its indexes. Then drop `question_stats`, `streaks`, `notification_prefs`, and `account_merge_batches`; remove `profiles.learning_state` and the added columns and score constraint from `quiz_attempts`. Keep the original `profiles` and `quiz_attempts` tables and their original owner policies. Dropping the four new tables permanently deletes their rows.

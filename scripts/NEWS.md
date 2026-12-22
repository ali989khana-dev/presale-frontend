# News rotation

The homepage and /news share src/app/api/home-news/selection.json. The initial
edition uses the publishers’ dates as the retention start. New picks keep the
original publication date and expire 30 days after selection, in UTC. There
can be more than eight cards when weekly windows overlap a 30-day period.

The Refresh Metanews stories GitHub Action checks daily at 16:23 UTC. It
selects one item Monday–Wednesday and one Thursday–Sunday, with daily retries
if a source was down. Candidates must be published within the last seven UTC
calendar days. The newest eligible item wins, with source variety breaking
same-day ties. If no fresh item is available the slot stays open. The job
only commits the selection file when it changes. No paid feed key is needed.

Deployment needs Actions enabled on the default main branch, permission for
github-actions[bot] to push to main, and a hosting integration that deploys
bot commits. Check the first run in Actions and compare the deployed
/api/home-news response with the edition. If branch rules require human
review, use the local commands below and submit the JSON through normal review.
Keep branch protections intact. Pause automation by disabling the workflow.

Run from the repository root after installing dependencies.

- `node --test scripts/news.test.mjs` tests the selection and RSS parsing offline.
- `node scripts/news.mjs` checks feeds without saving.
- `node scripts/news.mjs --write` updates the local edition.

Use original publisher links and dates. The scheduler only extracts titles
and links, using local artwork. Editorial summaries are optional. Check reuse
terms before adding any new publishers or third-party images.

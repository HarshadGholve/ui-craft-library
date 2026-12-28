# The 32 checks

Read with `SKILL.md`. The number in brackets is the prompt's place in the reel. The order here is the order to work in.

Each check has: why it matters, **Skip** (when it does not apply, or not yet), **Ask** (a prompt to adapt), **Prove it**, a source, and the ui-craft pattern for the part people see.

## 1. Secure, and backed up

Before the first real user.

### Keys stay on the server [15]

A key in the browser bundle is public, whatever the variable is called.

- **Skip:** Keys made to be public are fine there: a Supabase publishable key, for example, but only with row level security on every table. A secret or service_role key skips those rules, so it never goes to a browser.
- **Ask:** "Search the code, the built bundle and the git history for keys, tokens and connection strings. List each with file and line, first four characters only, and say which are meant to be public. Move the secret ones behind a server route. Don't change any key yourself."
- **Prove it:** Build the app, then search the output folder for the key names and prefixes. Search history too: `git log -p -S"<prefix>" --all`.
- **Source:** https://supabase.com/docs/guides/getting-started/api-keys

### Roles, checked on the server, for each record [16]

"Admins can do more" is half of it. The usual hole is a signed-in person opening someone else's record by changing the id.

- **Skip:** An app with no accounts.
- **Ask:** "List every route and server action. For each: who may call it, where that is checked, and whether it checks that this record belongs to this person. Deny by default. Then add tests where user B asks for user A's record and gets 403 or 404."
- **Prove it:** Two test users on a local copy, one swapped id. With Supabase, list tables where row level security is off.
- **Source:** https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- **On screen:** Only the buttons you can use (`role-aware-ui`)

### Passwords [14]

Passwords must be stored with a slow, salted hash made for passwords.

- **Skip:** **Skip it if a service does sign-in for you** (Supabase Auth, Clerk, Auth0 and the like). Not storing passwords beats storing them well.
- **Ask:** "Find where passwords are saved. If we store them ourselves, use Argon2id with at least 19 MiB of memory, 2 iterations and 1 lane, and re-hash old ones at the next sign-in. If a service handles sign-in, tell me and change nothing."
- **Prove it:** Show the call and its settings, and the start of one stored test hash (`$argon2id$`). bcrypt with a work factor of 10 or more is acceptable in an older app; plain SHA or MD5 is a Stop.
- **Source:** https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html

### SQL injection [17]

Text from a person must never become part of a query.

- **Skip:** A query builder or ORM does this for you, except in its raw-SQL functions. Check those.
- **Ask:** "Find every raw query and every string joined into SQL. Turn values into parameters. Table names, column names and sort direction can't be parameters, so pick those from a fixed list. Don't escape by hand."
- **Prove it:** The list of raw queries before and after, and a test that sends `' OR 1=1 --`.
- **Source:** https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html

### Limits on tries [18]

Stops password guessing, text-message bills and one script using up your quota.

- **Skip:** Your sign-in service may limit its own routes. Your own routes (contact form, AI calls, exports) are still yours.
- **Ask:** "Add limits to sign-in, codes, password reset, the contact form and anything that costs us per call. Count sign-in failures per account as well as per address, answer 429 with Retry-After, and use the same message whether or not the account exists. Keep the count somewhere all servers share."
- **Prove it:** Call the route in a loop on the local copy until it answers 429, and show the header.
- **Source:** https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html , https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429
- **On screen:** Resend code timer (`resend-timer`)

### Session cookies [19]

A cookie that scripts can read, or that travels without encryption, can be stolen.

- **Skip:** Sign-in services usually set their own. Look anyway.
- **Ask:** "Show me every cookie we set. Session cookies need Secure, HttpOnly, SameSite=Lax or Strict, a sensible Max-Age and, where possible, the __Host- prefix."
- **Prove it:** The `Set-Cookie` header from a real response: `curl -si <url> | grep -i set-cookie`.
- **Source:** https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/Cookies

### Backups you have restored once [26]

A backup nobody has restored is a hope.

- **Skip:** Never skip it if you keep anything people typed.
- **Ask:** "Tell me what backs up our database and uploaded files, how often, how long it is kept, and how much we could lose. Write a short restore guide. Then restore the newest backup into a separate, empty database and compare row counts."
- **Prove it:** The date of the last restore test. Look closely at free plans: **Supabase's Free plan has no automatic backups** (Pro keeps 7 days), and its database backups leave out uploaded files. The plan can change, so check the page.
- **Source:** https://supabase.com/docs/guides/platform/backups , https://supabase.com/kb/faqs/platform/free-plan-backups

## 2. Reliable

Before people depend on it.

### Time limits on every outside call [29]

Without one, a stuck service leaves people staring at a spinner and can tie up your server.

- **Skip:** Nothing. Every call to another service needs one.
- **Ask:** "List every call to another service. Give each a time limit based on how long it really takes: start from the slowest one in a thousand and add some room. Retry only calls that are safe to repeat, two or three times at most, with a growing and slightly random wait, and in one layer only."
- **Prove it:** Point one call at a test server that never answers and show what the person sees. The reel's "5 sec" is a fair first guess, not a rule.
- **Source:** https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
- **On screen:** Time limit, then a way on (`timeout-retry`)

### Pay once, order once [25]

A lost reply plus a second tap must not become a second charge.

- **Skip:** Apps where nothing costs money, sends a message or books a slot.
- **Ask:** "For each action that must happen once (pay, order, book, send), create one key when the order is made, send it with every try, save it with the result under a unique rule, and return the saved result for a repeat. Use the payment provider's own key as well. Check that its webhooks are safe to receive twice."
- **Prove it:** A test that sends the same request twice at the same moment and finds one row and one charge.
- **Source:** https://docs.stripe.com/api/idempotent_requests
- **On screen:** Pay once (`pay-once`)

### Tests on the paths that matter [30]

They let you change the app on Friday without fear.

- **Skip:** Don't chase a coverage number.
- **Ask:** "Write integration tests against a real test database for the five things that would hurt most if they broke: sign in, the main thing people come to do, paying, one refused permission, and one failing outside service. Run them before every release."
- **Prove it:** Break one of the five on purpose and show the test going red.
- **Source:** https://code.claude.com/docs/en/best-practices

### A way back [31]

The fastest fix for a bad release is the last good one.

- **Skip:** Many hosts have it built in. Try it before you need it.
- **Ask:** "Write down how to go back to the last release and who can do it. For database changes, use three separate steps: add the new shape, move over, remove the old one later, so that the old code still works."
- **Prove it:** Roll back once on purpose. "Back in one second" covers code only: on Vercel, Instant Rollback does not undo database changes or bring back old environment variables, and on the Hobby plan it reaches only the previous release.
- **Source:** https://vercel.com/docs/instant-rollback , https://martinfowler.com/bliki/ParallelChange.html

### Logs you can search [27]

"It broke for someone yesterday" should take minutes, not a day.

- **Skip:** A tiny app can use the host's logs, as long as the lines are useful.
- **Ask:** "Log one structured line per request: time, route, user id, result, duration and a request id that is also shown on the error screen. Never log passwords, tokens, keys, session ids, card data or connection strings."
- **Prove it:** Take a request id from an error screen and find its line. Then search the logs for "password" and "token".
- **Source:** https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html

### Watch the slow requests, not the average [32]

An average can look fine while one person in twenty waits.

- **Skip:** Below a few hundred requests a day, read the slowest ones by hand.
- **Ask:** "Show p50, p95 and p99 per route, plus errors and traffic. Send one alert a person can act on: for example p95 over 2 seconds for 10 minutes on the checkout route."
- **Prove it:** The three numbers for the busiest route from the last week.
- **Source:** https://sre.google/sre-book/monitoring-distributed-systems/
- **On screen:** Show the slow 5% (`tail-latency`)

### Tracing [28]

Shows which step of a request took the time.

- **Skip:** **Usually not yet.** It pays off when one request passes through several services, or when the logs show it is slow and not where.
- **Ask:** "Add OpenTelemetry with automatic instrumentation to the server only, send traces to [our tool], keep one in ten. Don't add custom spans yet."
- **Prove it:** Open one slow request and name the step that took the longest.
- **Source:** https://opentelemetry.io/docs/concepts/signals/traces/

## 3. Fast

When you have measured something slow. Write the number down first, change one thing, measure again.

### Too many trips to the database (N+1) [6]

A list of 20 orders should not make 21 queries. This is often the biggest win and costs nothing.

- **Skip:** Nothing. Check it first, before any cache.
- **Ask:** "Turn on query logging, open our three busiest pages and count the queries for each. Fix any that grow with the number of rows, by a join or one query for all ids. Then check that the columns we filter and sort by have an index."
- **Prove it:** Query counts before and after, with 10 and with 100 rows. The count should stay the same.
- **Source:** https://supabase.com/docs/guides/deployment/going-into-prod

### Send lists in pages [5]

The reel's list gets slower every month until it has pages.

- **Skip:** Lists that can never grow past a few dozen rows.
- **Ask:** "Give every list route a page size with a maximum. For long or busy lists, continue after the last row seen instead of skipping rows: skipped rows are still read, and new rows cause repeats. Use page numbers only where people really jump to a page."
- **Prove it:** Ask the route for a million rows and show that it returns the maximum.
- **Source:** https://use-the-index-luke.com/no-offset
- **On screen:** Load more, with a count (`load-more`)

### Search that waits for a pause [2]

One request per letter is wasteful, and old answers can replace new ones.

- **Skip:** Searching a list that is already in the browser.
- **Ask:** "In [search box], wait about 200 ms after the last letter, cancel the request before it, and ignore an answer that no longer matches the text. Enter searches at once."
- **Prove it:** Type "nagpur" on a slow connection setting and show one request and the right list.
- **Source:** https://www.algolia.com/doc/ui-libraries/autocomplete/guides/debouncing-sources/
- **On screen:** Search as you type (`search-as-you-type`)

### Photos load when needed [3]

Saves data on long pages.

- **Skip:** **Not for the photo people see first**: loading that one late makes the page feel slower.
- **Ask:** "Add loading="lazy" plus width and height to images below the first screen. Give the main image of the first screen fetchpriority="high" and no lazy loading."
- **Prove it:** The network list before and after scrolling, and the largest-content time.
- **Source:** https://web.dev/articles/browser-level-image-lazy-loading
- **On screen:** Text before assets (`text-before-assets`)

### Lighter photos [4]

A 2 MB photo in a small card is mostly waste.

- **Skip:** Your framework or image host may already do it. Check the response first.
- **Ask:** "Serve images at the size they are shown, as WebP or AVIF, whichever is smaller, with a fallback. Resize uploads on the way in and strip their location data."
- **Prove it:** The type and size of the five largest images on the busiest page.
- **Source:** https://web.dev/learn/performance/image-performance
- **On screen:** Text before assets (`text-before-assets`)

### Compressed text files [7]

Makes scripts and styles much smaller on the way.

- **Skip:** **Often already on.** Vercel, for example, does it for you.
- **Ask:** "Check whether our scripts, styles and API answers are compressed. If not, turn it on at the host or proxy, not in app code. Then list the five biggest packages in the bundle: sending less beats squeezing more."
- **Prove it:** `curl -sI -H "Accept-Encoding: br, gzip" <script url> | grep -i content-encoding`
- **Source:** https://vercel.com/docs/how-vercel-cdn-works/compression

### Caching [1]

The fastest request is the one you don't make. The reel opens with this. It belongs near the end.

- **Skip:** **Redis is rarely the first step.** Fix queries, then use browser and CDN caching, then the cache your framework has. Never put private data in a shared cache.
- **Ask:** "Name our slowest read that many people share and that rarely changes. Suggest the smallest cache that helps, how long it may be out of date, and what clears it when the data changes. Don't add a new service without asking me."
- **Prove it:** Time with and without it, how often it hits, and an edit that shows up within the promised time.
- **Source:** https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside

## 4. Scalable

When the numbers say so. Find the bottleneck first: more servers don't help a slow query.

### Servers that remember nothing [22]

Sessions and files kept on one server disappear when it restarts and are missing on the next one.

- **Skip:** Serverless hosts force this on you, which is good.
- **Ask:** "Find anything we keep in server memory or on its disk between requests: sessions, uploads, counters, timers. Move it to the database, file storage or a store with an expiry time."
- **Prove it:** Restart the server in the middle of a session and carry on.
- **Source:** https://12factor.net/processes

### Long work goes to a queue [21]

Reports, imports and mails should not hold a person or a request.

- **Skip:** Work that finishes in a second or two.
- **Ask:** "Move [report] to a background job. Answer at once with 202 and an address to check, show progress, allow cancel, retry safely, and keep failed jobs where I can see them. Use what our host or database offers before adding a service."
- **Prove it:** Start the job, close the tab, come back and find it done. Kill the worker halfway and show that it finishes once.
- **Source:** https://learn.microsoft.com/en-us/azure/architecture/patterns/asynchronous-request-reply
- **On screen:** Leave it running (`background-job`)

### Stop calling what is down [24]

After several failures, leave a broken service alone for a while and show the rest.

- **Skip:** **Usually not yet** for a small app. Time limits and a page that survives one missing part do most of the good. AWS itself warns that breakers add a mode that is hard to test.
- **Ask:** "Make [page] work when [service] is down: show the last good data with its time, keep the rest usable. Add a breaker only for a service that has failed us before, and tell me what it does while it is open."
- **Prove it:** Block that service on the local copy and use the page.
- **Source:** https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker , https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
- **On screen:** One part down, the rest works (`one-part-down`)

### More servers [20]

Adds room for more people at once.

- **Skip:** **Usually not yet, and often automatic.** A bigger machine is simpler until it isn't enough. The database is normally the limit, and extra servers can make that worse by opening more connections.
- **Ask:** "Load-test the staging copy with twice our busiest hour. Tell me what gives out first: queries, connections, memory or an outside limit. Don't change the setup."
- **Prove it:** The test's numbers and the first thing that failed.
- **Source:** https://learn.microsoft.com/en-us/azure/architecture/best-practices/auto-scaling

### Load balancing [23]

Shares requests between several servers.

- **Skip:** **Not needed with one server**, and a managed host does it for you. It needs number 22 first.
- **Ask:** "Tell me whether our host already spreads requests, and what its health check looks at. The check should fail when the app can't do its job, not only when it is off."
- **Prove it:** Stop one of two servers and show that nobody notices.
- **Source:** https://learn.microsoft.com/en-us/azure/architecture/best-practices/auto-scaling

## 5. What people see

Six of the 32 are about the screen. They live in the ui-craft skill as patterns with working code. Look them up there by slug.

| Prompt | Pattern |
|---|---|
| Skeleton loaders [8] | Skeleton loader (`skeleton`) |
| Optimistic UI [9] | Like now, sync later (`optimistic-like`) |
| No layout shifts [10] | Save its seat (`reserve-space`) |
| Fits every screen [11] | Fit the space, not the screen (`fit-the-container`) |
| Empty states [12] | Empty state that teaches (`teaching-empty-state`) |
| Page transitions [13] | Pages that know the way back (`page-push`) |

The usual target for number 10 is a layout shift score of 0.1 or less for at least 75% of visits: https://web.dev/articles/optimize-cls

## 6. What the 32 leave out

Check these too. The first three matter more than most of the list.

- **The owner of each record.** The reel says "roles". Most leaks are one signed-in person reading another's data. See check [16].
- **Input checked on the server.** Type, length, range and allowed file types, on every route. The form in the browser is a courtesy.
- **Old secrets in git history.** Removing the line does not remove the key. Replace the key.
- **Packages with known holes.** Run the package manager's audit, and turn on automatic update requests. Ask before big upgrades.
- **Error alerts.** Someone should hear about a crash before a customer writes.
- **Accessibility.** Keyboard, contrast, labels, reduced motion. The ui-craft patterns carry notes for each.
- **Spending limits.** A cap or an alert on every service that charges per use, AI calls above all.
- **People's data.** Know what you store, why, and how someone gets it deleted. This may be a legal duty where you work; ask someone who knows.

## Where this comes from

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ . It shows each prompt as one line with a small picture. The questions, limits, prompts and proofs here are our own, checked against the source named in each entry. The audio was not heard.
- Plan limits and prices of hosts change. The ones here were read in December 2026.

---
name: production-ready
description: A read-only audit that tells whether an app built quickly (often with AI) is safe to put in front of real people, and what to fix first. Covers sign-in and access rules, exposed keys, backups, limits, payments, slow queries, timeouts, logs, tests and rollback, with proof for every finding and a clear "not yet" for scaling work a small app does not need. Use it when the user asks if an app is production ready, ready to launch or go live, asks for a security, speed or reliability check before release, or wants to harden a prototype. Not for visual design (use ui-craft) and not for a single known bug.
---

# Production ready

Find out what is true about this app, fix what can hurt people first, and leave out what it does not need yet.

It started from a reel with 32 one-line prompts ("add Redis caching", "add circuit breakers"). Pasted one by one, prompts like these add parts to an app without checking whether it needs them. So this skill turns each one into a question, a proof and a sharper prompt. `checklist.md` has all 32, plus what the list leaves out.

## Who decides

1. **The project.** Its `CLAUDE.md`, architecture notes, chosen services and tests.
2. **The user's request.** "Only check security" means only that.
3. **This skill**, for everything the first two leave open.

If a check disagrees with a written decision in the project, report it as a question. Don't overrule it.

## Rules

- **Audit first, change nothing.** Read code, config and settings the user has shared. Report. Fix only what the user picks.
- **Ask before** you install a package, run a migration, change a live setting, rotate a key, touch production data or add a paid service. A new service is a decision for the user, not a detail.
- **No load tests, scans or attack attempts on a live system** unless the user owns it and says yes to that test. Use a local or staging copy with made-up data.
- **Never print a secret.** Name the file and line, show at most the first four characters, and say it must be replaced. Deleting it from the code is not enough once it has been committed or shipped.
- **Proof or "not checked".** Every pass and every fail needs a file and line, a command with its output, or a response header. If you can't see it (a dashboard setting, the backup plan), say so and tell the user where to look.
- **"Not needed yet" is a real answer.** Say what would change it.

## Order of work

The reel's caption gets this part right: don't add everything on day one.

1. **Secure, and backed up.** Before the first real user. A leak or lost data can't be undone.
2. **Reliable.** Before people depend on it: time limits, no double payments, logs you can read, a way back.
3. **Fast.** When you have measured something slow.
4. **Scalable.** When numbers say so. Most small apps on a managed host never reach most of this group.

## Steps

1. **Learn the app.** Read the project rules, the dependency file, the host and database config, the routes and the data model. Write down in five lines: what it stores, who signs in, which roles exist, whether money moves, what it runs on.
2. **Sort the checks.** Read `checklist.md`. Mark each check: applies, handled by the host or a service, or not needed yet. Say which service handles it and how you know.
3. **Check what applies**, in the order above. Follow the "Prove it" line of each check.
4. **Report** (format below). Stop there and ask which ones to fix.
5. **Fix one at a time.** Write or extend a test that fails first, make the smallest change, run the tests, show the proof again. One commit per fix.
6. **Check the screen too.** Many of these have a visible half: what people see while it is slow, down or refused. Use the matching ui-craft pattern named in the checklist.

## Report

Start with one sentence: safe to launch, safe after these fixes, or not yet. Then a table, worst first.

| Level | What | Proof | Fix | Size |
|---|---|---|---|---|
| Stop | Any signed-in user can read every invoice | `api/invoices/[id].ts:14` loads by id with no owner check; user B got user A's invoice on the local copy | Check the owner in the query, add a policy, add a test | small |

- **Stop**: people's data, money or accounts are at risk now. Don't launch.
- **Soon**: will hurt in normal use (no time limit, no tested backup).
- **Later**: worth doing, nobody is hurt today.

After the table, three short lists: **Handled for you** (by which service), **Not needed yet** (and the number that would change that), **Not checked** (and where the user can look).

Don't give a score out of 100. It hides the one row that matters.

## Prompts that work

"Add rate limiting" leaves the where, how much and how-do-I-know to chance. A useful prompt names the place, the behaviour, the limits and the proof. The checklist has one for each point, ready to adapt. The shape is always:

> In **[file or route]**, **[what should happen]**, using **[what the project already has]**. Don't **[limit]**. Show me **[the proof]**.

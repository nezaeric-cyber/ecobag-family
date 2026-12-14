# Daily assistant – how it works

A scheduled Claude Code session runs every morning at 05:43 (Kigali time). It:

1. Reads `assistant/TASKS.md` on branch `claude/ai-task-automation-assistant-bmvc8t`.
2. Works on each unchecked task under "To do" and "In progress", one at a time.
3. Commits its work to that branch (never to `main`), so nothing goes live
   on the website until you merge it.
4. Updates `TASKS.md` (moves tasks to "In progress", "Done" or "Needs you"
   with a one-line note) and writes `assistant/reports/YYYY-MM-DD.md`.
5. Sends you the morning report by email, Slack and phone notification.

## Rules the assistant follows
- Work only inside this repository. Never merge to `main`, delete history or force-push.
- Never spend money, sign up for services, send messages to customers, or
  change phone numbers, emails or prices without a task that says so.
- A task marked `(ask me first)`: prepare the work, then put it under "Needs you".
- If a task is unclear or blocked, move it to "Needs you" and say exactly what is needed.
- At most ~2 hours of work per morning; unfinished tasks stay "In progress".
- If there is nothing left to do, still send a short report saying so.

## Changing it
- Add or edit tasks: edit `assistant/TASKS.md`.
- Change these rules: edit this file. The daily run reads it fresh each morning.
- Change the time, pause or stop it: ask Claude to update or delete the
  scheduled task "Ecobag daily assistant".

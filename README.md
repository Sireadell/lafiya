# Lafiya: know when a teammate goes quiet

![CI](https://github.com/Sireadell/lafiya/actions/workflows/ci.yml/badge.svg)

*Lafiya* is how you ask "are you well?" in Hausa, which is the question every check-in asks.

**A check-in on Even G2 glasses, run from the team's Telegram group, so a coordinator knows in minutes when someone on a small field team goes quiet.**

Demo video (2:56): https://youtu.be/hwpQFUouZj8. It runs in the Even Hub simulator, not on real glasses.

![Ana's lens: next check-in time, her area and how many of the team have checked in](docs/img/03-lens.jpg)
*Ana's lens in the Even Hub simulator, shown over a stock photo of a doorway.*

| | |
|---|---|
| Try it, no glasses | https://callout-dih6.onrender.com/try (the lens and the team chat side by side, no sign-in) |
| Status page | https://callout-dih6.onrender.com/status (which parts are on, no names or positions) |
| Code | https://github.com/Sireadell/lafiya |

## Why I built it

![52 hours before anyone noticed](docs/img/01-52-hours.jpg)

October 2004, the Scottish Borders. A stand-in gamekeeper, working alone, was badly hurt when his quad bike rolled over. He had no way to raise the alarm or report in. Nobody noticed he was missing for 52 hours. He didn't survive.

The safety regulator's lesson was plain: people who work alone need a way of keeping in touch ([HSE case study](https://www.hse.gov.uk/agriculture/experience/lone-working-gamekeeper.htm)).

The same gap is there for anyone out of sight of the rest of their group:

- Hikers
- Friends out on a walk, or playing a game in the woods
- Volunteers on foot: welfare checks, charity drivers, flood wardens
- Anyone who works or plays alone, or in a small group spread out

I built Lafiya so someone notices in minutes, not hours.

## See it catch a missed check-in

This is the one thing Lafiya exists to do, and you can watch it happen in under four minutes.

1. Open [/try](https://callout-dih6.onrender.com/try). The lens on the left shows "Next check-in" counting down. Practice check-ins are due every 2 minutes.
2. Press **Tap** once to check in, then stop touching the lens.
3. When the countdown runs out, the lens flips to "▲ OVERDUE".
4. 30 seconds later, the chat on the right gets "Missed check-in notice: Alex (Area A1)", with reply buttons. One minute after that, the whole team gets "Still no check-in from Alex".
5. Press **Reached them, mark OK** under the notice. It now reads "Marked OK by Sam."

On a real run the gaps are longer: a check-in every 15 minutes, the coordinator told 2 minutes after it's due, and the whole team 5 minutes after that (17 and 22 minutes). `npm run proof` checks both notices at those real times, on a simulated clock (no real waiting).

## What is real and what is not

"Live" here means my own runs on the live server with real Telegram, 25 to 27 November, using my own accounts and two Even Hub simulators.

| Claim | Status |
|---|---|
| Missed check-in: coordinator told at 17 minutes, team at 22 | Seen live with real Telegram, on short timers. The real times are checked by automated tests on a simulated clock |
| A clue lands in the group as a map pin with reply buttons | Seen live with real Telegram |
| A coordinator's reply reaches the lens in about 2 seconds | Seen live with real Telegram, for a button, a typed line and a photo |
| Only the setup person or an admin can act | Seen live with real Telegram, from a second account |
| No position kept after a run | Tested. The live Sheet copy, read after a run, had 0 coordinate-shaped numbers |
| "I am OK" checks in, "I am not OK" doesn't | Seen in the simulator with the computer's voice. A human voice and the glasses mic not tried |
| Check-ins wait with no signal and go out later | Covered by automated tests, not yet run live |
| Team plan paid in Telegram Stars, safety record file | Covered by automated tests, not yet run live |
| Real G2 glasses, real users, a real Stars payment | Not tried |

The live runs found seven bugs. All are fixed and tested. The full claim-by-claim table, with the test file behind each one, is in [docs/DETAILS.md](docs/DETAILS.md).

## One round, start to finish

The chat pictures below were seen live with real Telegram, using my own accounts and Even Hub simulators.

On 29 November a family member, not me, pressed a reply button from my coordinator account, and it showed on the simulator lens.

![Maria in the hall, Ana at the door](docs/img/02-round.jpg)

Maria runs a volunteer round from the hall. Ana is at a door in the rain, hands full, phone in her pocket. Her lens shows when her next check-in is due, her area, and how many of the team have checked in. One tap and she's checked in. The pinned board in the group updates by itself.

![Ana's clue in the group, with reply buttons](docs/img/04-clue.jpg)

The side gate is locked, so she picks a quick clue from the menu. It lands in the group with reply buttons, plus two that AI drafts from her clue.

![Maria's reply reaching Ana's lens](docs/img/05-reply.jpg)

Maria taps "Move to your next area". **About two seconds later it's on Ana's lens.** Ana taps once, and the group sees she got it. Maria can also send a photo of the right door, a voice message that Ana reads as words, or `/ask all Are you OK?`, and the pinned board counts the answers.

![Ben's lens shows overdue, and Maria gets the notice](docs/img/06-missed.jpg)

Then Ben misses a check-in:

![Timeline: check-in at 0, next due at 15, coordinator told at 17, whole team told at 22](docs/img/timeline.png)

Once Maria reaches him, one button marks him OK.

![The end-of-run table in the group](docs/img/07-debrief.jpg)

When Maria ends the run, the group gets a table: check-ins, missed ones, and any area nobody checked in from, with a short AI summary. No position is kept after the run.

It's built on the Even Hub SDK (text and image containers, ring and temple taps, the glasses microphone, motion and device status) and on Telegram's Bot API with a Mini App. A clue becomes a Telegram map pin about 0.65 seconds after it reaches the server (four clues, 626 to 687 ms). Timers live on the server, so a paused phone still gets noticed, and with no signal, items wait and go out later.

## How this differs from what exists

| | Lafiya | Even AI on its own | A plain Telegram group chat | A paid lone-worker alarm service |
|---|---|---|---|---|
| Who notices a missed check-in | The server, on a timer. Coordinator told at 17 minutes, team at 22 | Nobody. It answers the wearer | Whoever spots the silence | The service, on its timer |
| Hands-free | One tap or "OK" on the glasses | Yes, by voice | No, phone out | Usually a phone app or alarm button |
| With glasses off | A Check in button in the volunteer's own Telegram chat, and the coordinator is told | Not used | Works, it's a phone | Works |
| Setup | Add the bot to the team's group, then `/run` | None | None | Sign up, add and train each worker |
| Cost to a small team | Free for 8 people per run. Every volunteer needs G2 glasses | Built in | Free | Paid per worker |
| Positions | Your own team only, cleared at `/end` | None | Stay in the chat | Held by the provider |
| What it can't do | Call anyone or replace 999 or 911 | Tell anyone you've gone quiet | Notice a silence | Live in the chat the team already uses |

## Check it in one minute

![The try page: the lens on the left, the team chat on the right](docs/img/08-try.jpg)

Open [/try](https://callout-dih6.onrender.com/try). You don't need glasses, a sign-in or an install. You get your own practice team for 30 minutes on the real lens app and bot, with the chat on the page instead of Telegram. It's a preview, not the glasses.

1. Press **Tap** to check in. The status board in the chat updates.
2. Type a clue, say "gate on Mill Lane is locked", and press **Say it**. It lands in the chat with reply buttons.
3. Press a reply button there. It shows on the lens. Tap again to say "got it".

The missed check-in steps are [above](#see-it-catch-a-missed-check-in).

To check the code yourself, you need Node 22 or newer. No keys or accounts.

```powershell
git clone https://github.com/Sireadell/lafiya
cd lafiya
npm install
npm run proof
npm test
```

| Command | What it shows | Result today |
|---|---|---|
| `npm run proof` | A full run on a Telegram stand-in (a copy of the chat that runs on your computer): pairing, clue pin, reply, notices at 17 and 22 minutes, battery, glasses off, gone quiet, debrief, clean-up | 23 of 23 checks pass, 37 messages sent |
| `npm test` | Server tests, with a simulated clock so timers run in milliseconds | 210 of 210 pass |
| `cd glasses; npm install; npm test` | The lens app against simulated glasses and a stand-in server | 72 of 72 pass |
| `npm ci --prefix glasses; npm run panel:proof` | The real lens app against a local server, with simulated glasses input and a Telegram stand-in | All checks pass |

GitHub Actions runs all four on each push. The glasses app is a private beta on Even Hub with 3 testers invited. Nobody has run it on real glasses yet.

The server uses one outside package, an MP3 encoder for voice notes. Everything else is plain Node.

## Track 1 (Messaging and News) and Best Telegram

| Prize line | Best proof |
|---|---|
| Track 1: "Reply by voice, or approve a reply drafted by an AI agent" | Volunteers answer by holding to talk or with one tap. Under each clue the coordinator gets up to 2 AI-drafted replies, and one was pressed live in Telegram and the reply sent |
| Best Telegram: "the best use of Telegram (accounts, bots, channels or Mini Apps) on G2" | A bot that pins one status board and edits it in place, sends clues as protected map pins, and a Mini App that opened inside Telegram on the live server |
| Both | A 3 second voice reply from the coordinator showed on Ana's lens as "Check the blue door first." |

Every Telegram feature used, every Even Hub SDK part, and the Sheet and AI pieces are listed in [docs/DETAILS.md](docs/DETAILS.md).

## Limits

Lafiya sends team notices. It is not a life-saving tool or an emergency service, and it's no replacement for radios or calling 999 or 911. "Ask team for backup" is a team message and calls nobody. There's no route finding and nothing medical. "Still there?" only asks.

Nothing listens in the background. The mic opens while you hold to talk or pick Clue by voice, and for three short rounds when a check-in is due or on "Still there?". There's no camera on the glasses, so photos come from the phone. Positions only go to your team's chat, never to the AI.

Not checked yet: real G2 glasses (the simulator sends no photos or motion, so the camera, album, left temple tap and "Still there?" are untested), a human voice on the lens, whether the app-closed notice leaves a real phone, and a real loss of signal. An arrow to your area and a trail map aren't built.

Who would pay is a guess. I haven't asked a buyer or tested a price. I'd start with groups that already run weekly volunteer shifts from a group chat, paying per team. The Team plan is priced at 250 Stars a month to test that, and free teams keep 8 people per run.

The full gaps table is in [docs/DETAILS.md](docs/DETAILS.md).

## More detail

[docs/DETAILS.md](docs/DETAILS.md) has the full Telegram feature table, the Even Hub SDK table, the claim-by-claim table, privacy and consent, the known gaps, and how to run it with your own bot.

## What existed before 23 November

Nothing in this repo existed. The first commit is 24 November. Two earlier projects of mine shaped the approach, and no code was copied across: the speech to text step follows my voice record book Gbam (github.com/Sireadell/gbam, AssemblyAI), and the Telegram alert pattern follows an earlier alert bot of mine.

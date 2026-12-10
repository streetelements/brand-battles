# Archive footage and books: how to add them

Battling Brands shows real footage of what happened inside the game, and offers longer videos and
books as a deeper dive. Every item is real and checked. Nothing is added from memory.

## Where it lives
- `content/media/BBxxx.json`, one file per campaign, validated by `CampaignMedia` in `packages/schema`.
- `clips`: short videos tied to one round (`scenarioId` + `roundId`). They appear in that round's
  "What actually happened" panel, so they unlock only after the player decides the round.
- `videos`: longer videos for the deeper dive.
- `books`: title, authors, publisher, year and a valid ISBN-13 (the check digit is tested).
- After adding a file, run `python3 scripts/gen-content-index.py` and `pnpm test`.

## Rules
1. **Verify every video.** Fetch `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<ID>&format=json`.
   It must return a title and an uploader. Copy the uploader into `channel` exactly. A failed lookup
   means the video is gone or private, so leave it out.
2. **Prefer official uploads.** That means the company, the broadcaster (for example "CBS Evening News"),
   or the documentary's publisher. Set `official: true` only for those. Fan uploads are allowed when no
   official copy exists. They are labeled in the game as "not uploaded by the company or broadcaster"
   and are tracked for rights review in the same way as logos.
3. **Match the round.** A clip must show the moment the round covers, or the same campaign from those years.
   The `note` says exactly what it is, and `year` is the year of the footage, not the upload year.
4. **Verify every book.** Check it against the publisher's page or a library catalog (NYPL, WorldCat,
   university catalogs). Use the ISBN-13 of an edition that exists. Prefer the current edition.
   Don't claim a book is in or out of print unless you have checked.
5. **No spoilers.** Clips stay in their round. Books and long videos show only after a standalone battle
   or on the last stage of a full campaign, because titles like "How Pepsi Won the Cola Wars" give away
   the ending.
6. **No affiliate links** unless David approves an affiliate account. The links go to Bookshop.org search
   and WorldCat, by ISBN.
7. Set `verifiedOn` to the day you checked. Re-check before each release, because videos get taken down.

## Privacy and security
- The player sees a styled poster first. Nothing is requested from YouTube until they press play.
- Videos play in YouTube's privacy-enhanced player (`youtube-nocookie.com`). The site's
  Content-Security-Policy allows frames from that host only.
- Game music stops while footage plays and returns on the next screen.

## Status
| Campaign | Clips | Long videos | Books | Checked |
|---|---|---|---|---|
| BB001 Coca-Cola vs Pepsi | 2 (S01 round 1: 1981 Pepsi Challenge spot, fan upload; S04 round 1: CBS Evening News, Apr 23 1985, official) | 1 (Business Casual, Pepsi in the USSR) | 4 | 2026-12-10 |
| BB002 to BB078 | none yet | none yet | none yet | pending |

Pending for BB001: the 1982 Diet Coke launch, Pepsi's 1984 "New Generation" spots, the July 1985 Coca-Cola
Classic return, and the 1993 return to India. Searches so far turned up deleted or unofficial copies only.

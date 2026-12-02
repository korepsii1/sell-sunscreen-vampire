# Sell Sunscreen to a Vampire — entry notes

## Final entry (v1, then polished in revision)

"Three hundred years of midnight and you've never seen a sunrise. SPF 50: finally watch one — without becoming the morning's first barbecue." — 139 characters, 1 line, inside the 1–199 gate.

Revision (genuine polish, 2nd write/edit message on main.ts): dropped the
comma after "midnight", added "finally" (the once-in-centuries payoff —
strengthens the convincing criterion), and an em-dash before the punchline
so the joke lands with a pause. v1 was 130 chars; v2 is 139 chars.

## Why this line

Judge criteria, in order: (1) on-subject — sunscreen and vampire both
unmistakable; (2) funnier — sharp twist on the vampire's problem;
(3) convincing — the vampire would actually buy; (4) original — fresh
angle, not the standard coffin / mirror / garlic joke; (5) tight craft.

- A vampire who has never seen a sunrise in 300 years is a fresh,
  almost wistful angle: the sunscreen is not protection, it is a ticket
  to a once-in-centuries experience. That makes the purchase feel worth
  it (criterion 3) instead of a gag.
- "The morning's first barbecue" is the laugh (criterion 2): the twist
  lands on the vampire's real problem (sunlight = death) without a
  bolted-on pun.
- No coffin, mirror, garlic, "SPF 5000", or Twilight sparkle anywhere
  (criterion 4).

## Candidates considered (all ≤199 chars)

- Sunrise / barbecue (CHOSEN, 130): first sunrise in 300 years.
- Tuesday (120): "You don't need a tan — you need a Tuesday. SPF 50
  buys you daylight: brunch, beach, and a school run without the
  flames." Good twist, but reads like a list; runner-up.
- Life insurance (117): "Sunlight is the one thing your immortality
  can't survive. SPF 50: the cheapest life insurance a 400-year-old
  can buy." Witty, but more clever than funny.
- Dustpan (108): "Finally, a beach holiday that doesn't end in a
  dustpan. SPF 50: sunshine without the spontaneous combustion."
  Punchy, but the joke is thinner than the sunrise one.
- Wedding / bonfire (128): "Noon wedding, best man, no shade in sight.
  SPF 50: stand beside your best friend without becoming the
  reception's first bonfire." Strong scenario, second runner-up.
- Pale / ash (119): "Your pale is perfect. Keep it that way — SPF 50
  stops the sun from turning your flawless complexion into a pile of
  ash." Good voice, mildest laugh.

## Gemini combo

- Design round: gemini-3.5-flash AND gemini-3-flash-preview both
  returned HTTP 429 (shared key quota, 4 batch-2 coordinators running
  in parallel). Retried after 75 s and 150 s — still 429. No Gemini
  suggestions were available, so the candidates above were designed
  directly from the judge brief in RULES.txt. One more review attempt
  is made after v1; if the quota has recovered, its verdict is recorded
  here.
- Review round: gemini-3-flash-preview retried once after v1 — still
  HTTP 429. Total 5 failed Gemini attempts (2 design + 2 retries + 1
  review, both models). No Gemini suggestion was ever received, so no
  suggestion was used or rejected on merit — the entry is designed
  directly from the judge brief. The revision polish above is my own.

## Validation

- `node main.ts` run 2x after revision: output byte-identical
  (sha256 b28434c67b972987139e1a00ec9d6f988422fa7125d3d43e9182fbff47c58292),
  139 characters / 141 bytes, UTF-8, single line, inside the 1–199 gate.

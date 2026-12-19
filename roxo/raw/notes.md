# Roxo Ao Vivo (Onde Assistir), iOS: notes for the App Store screenshots

## What it does
- **EN:** Roxo shows where to watch every game, free or paid, with the channel or streaming service, its delay, live scores, stats and line-ups. It covers soccer, the NFL, the NBA, volleyball, tennis and Formula 1.
- **PT-BR:** O Roxo mostra onde assistir a cada jogo, de graça ou por assinatura: o canal ou streaming, o delay, placar ao vivo, estatísticas e escalações. Tem futebol, NFL, NBA, vôlei, tênis e Fórmula 1.

This is a **sports** app. The iOS version has no film or series pages, streaming-service picker, onboarding, watchlist/favourites, push alerts or sign-in, so there are no screenshots of those. Please don't promise them in the captions.

## Audience
Sports fans in Brazil who want to know which channel or streaming service has the game. Portuguese first; the app is also fully in English.

## Screens (same file names in pt-br/ and en/)
| File | Screen | Selling point |
|---|---|---|
| 01-home | Today's games | Every game of the day, with a "free" tag |
| 02-where-to-watch | Match page, where to watch | **Main feature**: free and paid channels, and each one's delay |
| 03-prediction | Match page, prediction | Probabilities and a tip |
| 04-standings | Premier League table | Standings |
| 05-leagues | Leagues | Popular leagues, by country |
| 06-search | Search | Trending games and competitions |
| 07-match-stats | Match page, stats | Player of the match, possession, xG |
| 08-lineups | Match page, line-ups | Pitch view with player ratings |
| 09-f1-championship | Formula 1 standings | Drivers and teams |
| 10-nba | NBA match page | Other sports, quarter by quarter |

Suggested order: 02, 01, 07, 08, 04, 09, 10, 03, 05, 06.

Captured on the iPhone 17 Pro Max simulator (6.9"), 1320 x 2868 px, dark mode, real data, kick-off times in Brasília time. The status bar reads "09:41" because the simulator is set to 24-hour time. The PNGs are raw simulator captures with an alpha channel; export the final images without alpha, which App Store Connect requires.

## Brand
| Role | Hex |
|---|---|
| Primary purple | #4918A5 |
| Bright purple (on dark) | #A57BF4 |
| Neon lime (live) | #C8FF00 |
| Green (free, selected tab) | #21C45D, #75FA74 |
| Dark background / card | #0D1117 / #131820 |
| Light background | #FAF9F5 |
| Splash background | #1A0030 |

- **Font:** Sora (Regular, Medium, SemiBold, Bold; open licence, OFL).
- **Mascot:** the purple elephant in a TV frame ("Elefante Roxo").

## Store details
- Name on the home screen: **Roxo Ao Vivo**. The logo inside the app reads "Roxo OndeAssistir". The App Store name is the owner's call.
- Bundle ID: `tv.ondeassistir.onde`
- Version 1.0, **not on the App Store yet**, so there is no store URL.
- iPad: supported, with its own landscape layout (sidebar). No iPad screenshots here yet; the App Store needs a 13" set because the app supports iPad.
- iOS 17 or later.

## Proof
None to quote: no App Store rating, user count or press found. Please don't add any without the owner's numbers.

## Check before publishing
- The screens show club, league and broadcaster logos and player photos that belong to third parties. The owner should decide whether to keep them in store screenshots.
- `03-prediction` shows a tip with probabilities. Avoid captions that read like betting.

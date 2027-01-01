# Grind to 9 ✳

**A daily vocabulary studio for the long road to IELTS Band 9.0.**

Grind to 9 is a responsive, static vocabulary-learning website: real-life words, academic vocabulary and natural expressions, with pronunciation and recall practice.

## Features

- **30 starter vocabulary entries**, backfilled from December 26, 2026 to January 1, 2027.
- **US pronunciation**: attempts real dictionary audio (via [Free Dictionary API](https://dictionaryapi.dev/)) for single words, falling back to the browser's English text-to-speech voice; multiword expressions use speech synthesis. Audio requires a browser that supports playback and internet connectivity; synthesized voices vary by device. Dictionary recordings are only available for some words.
- Three kinds of **interactive quizzes**: meaning matches, context clues, and listening identification.
- **Spaced review queue** with increasing intervals after correct answers, shortened after mistakes.
- Search, category filters, favorites, and saved learning progress in browser `localStorage`.
- No accounts, backend, API keys, bundler, or paid services needed.

## Run it

Open `index.html` in a browser, or serve the folder using any static file server. The site is entirely HTML, CSS and vanilla JavaScript.

## Publish to GitHub Pages

This repository is designed to work directly from the root of the `master` branch.

1. Open [repository Settings → Pages](https://github.com/RyanNg1403/grind-to-9/settings/pages).
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select **master** and **/(root)**, then **Save**.
4. Visit **https://ryanng1403.github.io/grind-to-9/** after GitHub completes publishing.

GitHub Pages must be enabled in repository settings. Committing files alone does not guarantee the URL is live.

## Add vocabulary

Add entries to the `WORDS` data array at the top of `app.js`. Each entry includes:

```js
{
  id: 31,
  date: "2027-01-02",
  term: "your word",
  category: "Everyday", // or Advanced or Expression
  ipa: "/.../",
  definition: "Short, precise definition.",
  example: "One natural example sentence."
}
```

Use unique IDs. The app automatically shows the latest date and adds entries to all quizzes and reviews.

## IELTS focus

The title expresses the goal of IELTS **overall Band 9**, but vocabulary is only one part of that goal. The lessons intentionally mix high-precision academic usage with ordinary vocabulary and native-like phrases, rather than memorizing exotic words. Strong Writing and Speaking responses require accurate, context-appropriate word choice, not unnecessary complexity.

## Privacy

No user login or external storage: practice state is saved in **your current browser**. Clearing local data clears your progress, and it does not sync between devices.

## Development status

The site is a working first version. Automated daily GitHub commits are **not configured yet**, nor are scheduled vocabulary emails guaranteed. This avoids claiming reliable unattended permissions before they're validated.

## Character progression

Open the knight portrait in the header to view your progress. Each word awards one permanent point when it first reaches three mastery marks. Existing words at or above that threshold count automatically. Every three points grant a level. Armor changes automatically from Wanderer to Knight (3 points), Paladin (12), and Sunwarden (30). Missed reviews can reduce current mastery without costing character levels. Progress lives in the same browser storage as your review history.

The pixel landscape and armor portraits are local WebP assets. Ambient embers and entrance animations respect the device’s reduced-motion setting.

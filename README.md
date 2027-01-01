# Grind to 9

[**Start practicing →**](https://ryanng1403.github.io/grind-to-9/#home)

Daily IELTS vocabulary practice with a pixel-art knight who levels up as you master words.

## How it works

- **Learn** a day's words or browse the whole week. Listen to pronunciation, read examples, or select a word to look it up in Oxford.
- **Practice** with meaning, context, or listening quizzes. Correct answers space reviews farther apart. Missed words return sooner.
- **Level up** by filling the three marks on a word. Each new mastery earns one permanent point. Every three points grant a level. Select the knight to see your armor and stats.

Progress and bookmarks stay in this browser. Clearing site data erases them.

## Run locally

Open [index.html](index.html) in a browser. No installation or build step required.

## Add vocabulary

Append an entry to `WORDS` in [app.js](app.js). Give it a unique numeric ID and use the lesson date in `YYYY-MM-DD` format. Keep existing IDs stable so saved progress stays attached to the right words.

```js
{
  id: 31,
  date: "2027-01-02",
  term: "mend",
  category: "Everyday",
  ipa: "/mend/",
  definition: "To repair something broken or damaged.",
  example: "Can you mend this torn sleeve?"
}
```

Choose `Everyday`, `Advanced`, or `Expression`. Add `example2` for a second sentence. Oxford links are generated from the term. Use `oxfordEntries` for exceptions such as idioms listed under a headword.

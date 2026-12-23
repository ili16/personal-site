# ili16.de

Hugo site, deployed to GitHub Pages on every push to `main`. Preview locally with `hugo server` (add `-D` to see drafts).

## Languages

English lives at `/`, German at `/de/`. Each page is a pair of files: `name.en.md` and `name.de.md`. A page that exists in only one language still shows up in both lists, marked with its language. Interface words are in `i18n/`.

## Adding a recipe

Make a folder `content/recipes/my-recipe/` with `index.en.md`, `index.de.md` and the photos. Both languages share the photos.

```yaml
---
title: Smashed Burger
date: 2026-01-31
category: fast-food        # mains, fast-food, pizza, bread, sides, sweet
yields: 4 burgers          # optional
time: 30 min               # optional
ingredients:
  - group: Sauce           # optional heading
    items:
      - { amount: "120 ml", name: "mayonnaise" }
      - { name: "salt" }
steps:
  - title: Toast the buns
    do:                    # short steps, shown on the card
      - Toast the buns in butter until golden brown.
    story: |               # optional long version, shown in the story
      The longer text, in Markdown.
    photos:                # optional, shown in the story
      - { src: buns.jpg, alt: "Toasted buns" }
notes:                     # optional tips
  - The dough freezes well.
source: { title: Original recipe, url: https://example.com }  # optional
---
Optional introduction in Markdown, shown at the top of the story.
```

- `cover.jpg` is the main photo.
- Add `#card` or `#story` to a recipe link to open that view.
- Phone photos can contain the place they were taken. Remove it before committing, for example with `exiftool -all= -tagsfromfile @ -Orientation photo.jpg`.

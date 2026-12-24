# ili16.de

Hugo site, deployed to GitHub Pages on every push to `main`. Preview locally with `hugo server` (add `-D` to see drafts).

## Languages

English lives at `/`, German at `/de/`. Each page is a pair of files: `name.en.md` and `name.de.md`. A page that exists in only one language still shows up in both lists and in both searches, marked with its language. Interface words are in `i18n/`.

Recipes are written in both languages. Thoughts are written in English only.

## Adding a post

Add `content/thoughts/my-post.en.md`, with no German file. The German side links to the English post.

```yaml
---
title: My post
date: 2026-01-31
description: One line for the list.   # optional
---
Text in Markdown.
```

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
    do:                    # short steps
      - Toast the buns in butter until golden brown.
    photos:                # optional, small photos under the step
      - { src: buns.jpg, alt: "Toasted buns" }
notes:                     # optional tips
  - The dough freezes well.
source: { title: Original recipe, url: https://example.com }  # optional
---
Optional introduction in Markdown, shown above the card.
```

- `cover.jpg` is the main photo. The card shows a wide strip from its middle; add `coverSize: 1536x872` (width x height) for a taller crop.
- Phone photos can contain the place they were taken. Remove it before committing, for example with `exiftool -all= -tagsfromfile @ -Orientation photo.jpg`.

## Search

The search in the header (or the `/` key) covers recipe names, ingredients, steps and posts. Its index is generated on every build, one per language, so new pages are included automatically.

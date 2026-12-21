# Roots of Change Community Centre — website

Live site: https://rootsofchangecc.github.io/website/

This is a small, hand-made Jekyll site. GitHub builds it automatically every time a file changes.
After you save a change on GitHub, wait 1–2 minutes and refresh the site.

## Where things are

| To change…                         | Edit this file                         |
|------------------------------------|----------------------------------------|
| Home page                          | `index.html`                           |
| Introduction                       | `introduction.md`                      |
| Our Plan                           | `our-plan.md`                          |
| Our Team (people, photos, verses)  | `_data/team.yml`                       |
| Upcoming events / courses          | `upcoming.md`                          |
| Past events (one file per event)   | `_events/` folder                      |
| Event photo albums                 | `assets/albums/` folder                |
| Donate                             | `donate.md` (details in `_config.yml`) |
| Contact                            | `contact.md` (emails in `_config.yml`) |
| Menu at the top                    | `_data/navigation.yml`                 |
| Emails, social links, PayPal link, fundraising amount | `_config.yml`       |
| Colours and fonts                  | top of `assets/css/style.css`          |
| Header / footer on every page      | `_includes/header.html`, `_includes/footer.html` |

Pages ending in `.md` are written in Markdown: `**bold**`, `## Heading`, `- list item`,
`[link text](https://example.com)`. Keep the block between the two `---` lines at the top of every file.

## Adding a news post (shows on the home page)

1. Open the `_posts` folder and choose **Add file → Create new file**.
2. Name it with the date and a short title: `2027-01-15-winter-registration-open.md`
3. Paste this and change the text:

```
---
layout: post
title: Winter registration is open
image: /assets/img/news/winter-2027.jpg
---

The first paragraph becomes the summary on the home page.

More details here...
```

The `image:` line is optional. To add a photo, upload it to `assets/img/news/` first
(**Add file → Upload files**), then use its name in the `image:` line.

The three newest posts appear on the home page; all posts appear on the News page.

## Adding photos to an event (photo albums)

Every event page has a photo folder in `assets/albums/` with the **same name as the event's file**.
Any photo you put in that folder appears automatically at the bottom of the event's page,
in a grid that enlarges when clicked. No code needed.

| Event page file (in `_events/`)       | Its photo folder                              |
|---------------------------------------|-----------------------------------------------|
| `first-fundraising-bazaar.md`         | `assets/albums/first-fundraising-bazaar/`     |
| `second-fundraising-bazaar.md`        | `assets/albums/second-fundraising-bazaar/`    |
| `ramadan-iftar-fundraiser.md`         | `assets/albums/ramadan-iftar-fundraiser/`     |
| `ramadan-arts-and-crafts.md`          | `assets/albums/ramadan-arts-and-crafts/`      |
| `nuraniyah-workshop-for-kids.md`      | `assets/albums/nuraniyah-workshop-for-kids/`  |
| `jazareyah-workshop.md`               | `assets/albums/jazareyah-workshop/`           |
| `nuraniyah-workshop-6.md`             | `assets/albums/nuraniyah-workshop-6/`         |
| `nuraniyah-course-3625.md`            | `assets/albums/nuraniyah-course-3625/`        |
| `refugee-assistance-2022.md`          | `assets/albums/refugee-assistance-2022/`      |
| `year-in-review-2016-2017.md`         | `assets/albums/year-in-review-2016-2017/`     |
| `year-in-review-2017-2018.md`         | `assets/albums/year-in-review-2017-2018/`     |

**Easiest way to upload a whole album**

1. On your computer, rename the album folder to the exact folder name above (e.g. `first-fundraising-bazaar`).
2. On GitHub, open the `assets/albums` folder and choose **Add file → Upload files**.
3. Drag the whole folder onto the page and click **Commit changes**.

Tips:
- Photos show in file-name order (`01.jpg`, `02.jpg`, … keeps them in the order you want).
- Use `.jpg`, `.png` or `.webp`. iPhone `.heic` photos don't show in web browsers; convert them to JPG first.
- Phone photos are often 3–8 MB each. Shrinking them to about 1600 pixels wide (around 300 KB)
  makes the pages load much faster. GitHub's web upload takes up to 100 files at a time, 25 MB each.
- Photos in a sub-folder form a separate album. To show one inside an event's text, add this line
  where you want it (with the folder name after `albums/`):
  `{% include album.html name="refugee-assistance-2022/mattresses" %}`

## Adding a new past event

1. In the `_events` folder, choose **Add file → Create new file** and name it, e.g. `eid-celebration-2027.md`.
2. Paste this and change the text:

```
---
title: Eid Celebration 2027
year: 2027
summary: One sentence shown on the Past Events card.
album: eid-celebration-2027
---

Write about the event here.
```

3. Upload the photos into `assets/albums/eid-celebration-2027/` as described above.
   The first photo of the album is used as the card picture (or set `image:` to choose one).

Events with a `year` are listed newest first on the Past Events page; events without one come after.

## Updating the fundraising bar

In `_config.yml`, under `fundraising:`, change `raised:` (numbers only, no `$` or commas)
and `updated:`. Set `show: false` to hide the bar everywhere.

## Adding the PayPal button

In `_config.yml`, under `donate:`, paste the PayPal donation link between the quotes of `paypal_url: ""`.
Until then the Donate page says "PayPal link coming soon".

## Using your own domain (e.g. roccc.ca)

In the repository's **Settings → Pages**, add the custom domain, then in `_config.yml`
set `url: "https://www.roccc.ca"` and `baseurl: ""`.

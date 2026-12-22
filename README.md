# The Clarity Compass website

The site for claritycoachingteam.com, hosted on GitHub Pages.

| File | What it holds |
|---|---|
| `_data/site.yml` | All text, photo choices and links on the page |
| `index.html` | The page template that `site.yml` fills in |
| `styles.css`, `script.js` | Design, the wheel exercise, and the form's behavior |
| `assets/` | Photos |
| `.pages.yml` | What the team can edit in Pages CMS |
| `_config.yml`, `_includes/t.html` | Build settings for GitHub Pages (Jekyll) |

## Editing the site (Pages CMS)

1. Go to https://app.pagescms.org and sign in (coaches use the email address their invitation went to).
2. Open the repository, then **Website**.
3. Change text or pick a photo. Sections follow the page from top to bottom.
4. Click **Save**. GitHub Pages rebuilds the site, and the change appears once the build finishes.

- **Placeholders:** text in [square brackets] shows on the page with a yellow highlight. Replace it and the highlight disappears.
- **Photos:** upload JPG, PNG or WebP files up to 2 MB. Coach photos are cropped to a square; testimonial photos to a small circle.
- **Repeated details:** dates and prices appear in several places (hero, webinar, pricing, FAQ, form). Update every place when they change.
- **History:** every save is kept in GitHub and can be restored from the repository's commit history.
- **Not editable in Pages CMS:** layout, colors, fonts, the menu, icon artwork, the wheel, and the Formspree connection. These need a code change.

## Preview on your computer

The page is built by Jekyll, the same tool GitHub Pages uses, so a plain file server shows the template instead of the page.

1. Install Jekyll (needs Ruby 3 or later, for example from Homebrew: `brew install ruby`, then `gem install jekyll`).
2. Run `./run-local.sh` in this folder and open http://localhost:8000.

Before making code changes locally, run `git pull` first: edits saved in Pages CMS go straight to GitHub.

## The application form (Formspree)

Submissions go to Formspree (form ID in the `<form class="apply-form">` tag in `index.html`), which emails them and keeps a copy in the Formspree dashboard.

| Field | Value |
|---|---|
| `name` | Applicant's name |
| `email` | Applicant's email |
| `stage` | Which sounds most like them right now |
| `hope` | What they'd like to walk away with |
| `webinar` | The webinar answer they chose (wording set in Pages CMS), or empty |
| `scholarship` | "Yes" if they asked to be considered, otherwise not sent |

`_subject` sets the email subject line. `_gotcha` is a hidden spam trap: people never see it, so the page doesn't send the form if it's filled in.

## Security

- The page sets a Content Security Policy (in `index.html`) that only allows its own files, Google Fonts, and form submissions to Formspree. If you add a new outside service (analytics, video, booking), add its address to that policy or the browser will block it.
- Text from `site.yml` is escaped, so anything typed in Pages CMS appears as plain text and can't add code to the page.
- Links to other sites open with `rel="noopener"`.
- Everything in this repository is public. Don't add internal notes, prices under discussion, or personal contact details.

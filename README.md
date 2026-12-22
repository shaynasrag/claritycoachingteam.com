# The Clarity Compass website

A single-page site: `index.html`, `styles.css`, `script.js` and the images in `assets/`.

## Run it on your computer

1. Open Terminal in this folder.
2. Run:

   ```sh
   ./run-local.sh
   ```

3. Open http://localhost:8000 in your browser.
4. Press Ctrl+C in Terminal to stop.

To use a different port, add it at the end: `./run-local.sh 8080`.

The script uses Python 3, which comes with macOS (check with `python3 --version`).

## Connect the application form to Formspree

The application form sends each submission to Formspree, which emails it to you and keeps a copy in your Formspree dashboard.

1. Sign up at https://formspree.io and create a new form (for example, "Clarity Compass applications").
2. Copy the form's endpoint. It looks like `https://formspree.io/f/abcdwxyz`.
3. In `index.html`, find `YOUR_FORM_ID` in the `<form class="apply-form" ...>` tag and replace it with your ID (the part after `/f/`).
4. Run the site locally, send a test application, and check that the email arrives.

Until the ID is added, the form shows: "This form isn't connected yet."

### What each submission contains

| Field | Value |
|---|---|
| `name` | Applicant's name |
| `email` | Applicant's email |
| `stage` | Which sounds most like them right now |
| `hope` | What they'd like to walk away with |
| `webinar` | "Save me a seat at the March 2 webinar", "I attended the webinar (webinar price, $149)", "Not right now", or empty |
| `scholarship` | "Yes" if they asked to be considered, otherwise not sent |

`_subject` sets the email subject line. `_gotcha` is a hidden spam trap: people never see it, so the page doesn't send the form if it's filled in.

## Security

- The page sets a Content Security Policy (in `index.html`) that only allows its own files, Google Fonts, and form submissions to Formspree. If you add a new outside service (analytics, video, booking), add its address to that policy or the browser will block it.
- Links to other sites open with `rel="noopener"`.

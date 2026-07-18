# How to update this website

Your whole site is 3 files + a folder of photos:

```
kaushal-vikas-site/
├── index.html      → the text/structure of the page
├── style.css       → all the colours, fonts, spacing
├── script.js       → the logic (which photos belong to which category)
└── images/
    ├── medical-batch1/
    ├── medical-batch2/
    └── carpentry/
```

## 1. Replacing the placeholder photos with your real ones

Each folder currently has 4 placeholder images just so you can see the
site working. To swap them:

1. Open the matching folder, e.g. `images/medical-batch1/`.
2. Delete the placeholder files (`batch1-1.jpg` etc.).
3. Drop in your real photos.
4. **Rename** them to match the names `script.js` expects
   (`batch1-1.jpg`, `batch1-2.jpg`, ...) — OR keep your own file names
   and just update the list in `script.js` (step 2 below) to match.

## 2. Adding MORE photos to an existing category

Open `script.js`. Near the top you'll see this:

```js
medical1: {
  title: "Medical Checkup — Batch 1",
  images: [
    "images/medical-batch1/batch1-1.jpg",
    "images/medical-batch1/batch1-2.jpg",
    "images/medical-batch1/batch1-3.jpg",
    "images/medical-batch1/batch1-4.jpg",
  ],
},
```

Just add another line for your new photo, pointing at wherever you put
the file, for example:

```js
    "images/medical-batch1/batch1-5.jpg",
```

Save the file — that's it, no other changes needed. The gallery reads
this list every time someone clicks "View photos".

## 3. Adding a whole NEW column (a new activity/category)

This takes two small steps: one in `script.js`, one in `index.html`.

**Step A — tell script.js about the new photos**

At the bottom of the `GALLERY` object in `script.js`, add a new entry:

```js
sports_day: {
  title: "Sports Day",
  images: [
    "images/sports-day/photo-1.jpg",
    "images/sports-day/photo-2.jpg",
  ],
},
```

Then create the matching folder: `images/sports-day/` and put your
photos in it.

**Step B — add a card for it in index.html**

Inside `<main class="log">`, copy one whole card block (an
`<article>...</article>`) and edit it:

```html
<article class="entry-card" data-category="sports_day">
  <div class="stamp stamp--medical" aria-hidden="true">
    <span>service&nbsp;&middot;&nbsp;verified</span>
  </div>
  <div class="card-icon">🏆</div>
  <h2>Sports <em>Day</em></h2>
  <p>A short description of this activity goes here.</p>
  <button class="view-btn" data-open="sports_day">View photos →</button>
</article>
```

The important part: `data-open="sports_day"` on the button must exactly
match the key you used in `script.js` (`sports_day`). That's the only
thing connecting the button to its photos.

The page automatically arranges cards into a responsive grid, so a 4th
card will just wrap onto a new row — you don't need to change any CSS.

## 4. Changing the numbers in the hero (top of page)

In `index.html`, find:

```html
<span class="stat-number" data-count="8">0</span>
<span class="stat-label">Service days</span>
```

Change `data-count="8"` to whatever number you want. It animates
counting up automatically.

## 5. Viewing your changes

Just double-click `index.html` to open it in your browser — no
installation needed. Refresh the page after saving any file to see
your changes.

## 6. Publishing it online (like the reference site)

The easiest free option is **Vercel** (what `8-a-projectforall.vercel.app`
uses) or **GitHub Pages**:

- Create a free GitHub account and a new repository.
- Upload this whole folder to it.
- On Vercel, choose "Import Project" → pick that repository → Deploy.
  Since this is a plain HTML/CSS/JS site (no build step), Vercel will
  serve it as-is.

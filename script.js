/* =========================================================
   KAUSHAL VIKAS -- script.js
   This file has ONE job the whole site depends on: a list of
   which image files belong to which category. Everything else
   (opening the gallery, the lightbox, the counters) just reads
   from this list -- you never have to touch the HTML to add photos.
   ========================================================= */

// -----------------------------------------------------------
// 1. THE PHOTO LIBRARY
//    "key"   -> must match the data-open value on a button
//               and the data-category value on its <article>
//    "title" -> heading shown at the top of the gallery popup
//    "images"-> array of file paths, in the order you want them shown
// -----------------------------------------------------------
const GALLERY = {
  medical1: {
    title: "Medical Checkup -- Batch 1",
    images: [
      "images/medical-batch1/batch1-1.jpeg",
      "images/medical-batch1/batch1-2.jpeg",
      "images/medical-batch1/batch1-3.jpeg",
      "images/medical-batch1/batch1-4.jpeg",
    ],
  },
  medical2: {
    title: "Medical Checkup -- Batch 2",
    images: [
      "images/medical-batch2/batch2-1.jpeg",
      "images/medical-batch2/batch2-2.jpeg",
      "images/medical-batch2/batch2-3.jpeg",
      "images/medical-batch2/batch2-4.jpeg",
    ],
  },
  carpentry: {
    title: "Carpentry Work",
    images: [
      "images/carpentry/carpentry-1.jpeg",
      "images/carpentry/carpentry-2.jpeg",
      "images/carpentry/carpentry-3.jpeg",
      "images/carpentry/carpentry-4.jpeg",
    ],
  },

  // To add a whole NEW column/category, copy this block, give it a
  // new key, and see HOW_TO_ADD.md for the matching HTML you need
  // to paste into index.html.
  //
  // newcategory: {
  //   title: "My New Activity",
  //   images: [
  //     "images/new-category/photo-1.jpeg",
  //     "images/new-category/photo-2.jpeg",
  //   ],
  // },
};

// -----------------------------------------------------------
// 2. GRABBING THE PAGE ELEMENTS WE NEED TO CONTROL
// -----------------------------------------------------------
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalGrid = document.getElementById("modal-grid");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

// -----------------------------------------------------------
// 3. OPEN A GALLERY when a "View photos" button is clicked
// -----------------------------------------------------------
document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-open");
    const entry = GALLERY[key];
    if (!entry) return; // safety check if a key is mistyped

    modalTitle.textContent = entry.title;

    // Build one <img> per photo and drop it into the grid
    modalGrid.innerHTML = ""; // clear whatever was there before
    entry.images.forEach((src) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = entry.title;
      img.loading = "lazy";
      img.addEventListener("click", () => openLightbox(src));
      modalGrid.appendChild(img);
    });

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  });
});

// -----------------------------------------------------------
// 4. CLOSE THE GALLERY (backdrop click or the close button)
// -----------------------------------------------------------
document.querySelectorAll("[data-close]").forEach((el) => {
  el.addEventListener("click", () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  });
});

// -----------------------------------------------------------
// 5. LIGHTBOX -- click a thumbnail to see the full-size photo
// -----------------------------------------------------------
function openLightbox(src) {
  lightboxImg.src = src;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
}
document.querySelector("[data-lightbox-close]").addEventListener("click", () => {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }
});

// close on Escape key, for either popup
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modal.classList.remove("is-open");
    lightbox.classList.remove("is-open");
  }
});

// -----------------------------------------------------------
// 6. HERO COUNTERS -- animate the numbers counting up on load
// -----------------------------------------------------------
document.querySelectorAll(".stat-number").forEach((el) => {
  const target = parseInt(el.getAttribute("data-count"), 10);
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 30));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current;
  }, 40);
});
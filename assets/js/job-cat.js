// Job-hunting cat next to the page title: each click shows the next message,
// and the words (or Chinese characters) of that message pop in one by one.
(function () {
  var QUOTES = [
    "Hello! I need a job",
    "Hi! Thanks for visiting the cat 🐱",
    "Hire my human pls 🥺",
    "Badge on, ready for work!",
    "Will code for treats 🐟",
    "Pet the cat for paper luck ✨",
    "Open to internships & full-time!",
    "Working hard (and napping harder)",
    "My GPU is warm, come sit",
    "Zero bugs, only purrs",
    "Reviewer 2 couldn't resist me",
    "Powered by coffee & catnip ☕",
    "Training loss down, mood up 📈",
    "Click again, I dare you",
    "Yes, the lanyard is real",
    "Good vibes & clean gradients ✨",
    "Seeking snacks & a great team",
    "You've petted me a lot today",
    "Okay, back to job hunting!",
  ];
  var WORD_STEP = 75; // ms between English words
  var CHAR_STEP = 55; // ms between Chinese characters

  var btn = document.getElementById("job-cat");
  if (!btn) return;
  var img = btn.querySelector(".job-cat__img");
  var bubble = btn.querySelector(".job-cat__bubble");
  var text = btn.querySelector(".job-cat__text");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // words / emoji / single CJK characters / punctuation / whitespace
  var TOKEN = /\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*|[A-Za-z0-9&'’.!?,:;\-]+|\s+|[\s\S]/gu;
  var IS_CJK = /[\u2E80-\u9FFF\uFF00-\uFFEF\u3000-\u303F]/;

  var index = 0;

  function render(quote, animate) {
    text.textContent = "";
    var delay = 0;
    var tokens = quote.match(TOKEN) || [];
    tokens.forEach(function (tok) {
      if (/^\s+$/.test(tok)) {
        text.appendChild(document.createTextNode(" "));
        return;
      }
      var span = document.createElement("span");
      span.className = "job-cat__tok";
      span.textContent = tok;
      if (animate) {
        span.style.animationDelay = delay + "ms";
        delay += IS_CJK.test(tok) ? CHAR_STEP : WORD_STEP;
      } else {
        span.style.animation = "none";
        span.style.opacity = "1";
      }
      text.appendChild(span);
    });
    var label = "Cat says: " + quote + ". Click for another message.";
    btn.setAttribute("aria-label", label);
  }

  function restart(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth; // reflow so the animation can run again
    el.classList.add(cls);
  }

  function show(i, animate) {
    index = i;
    render(QUOTES[i], animate && !reduce);
    if (animate && !reduce) {
      restart(bubble, "is-popping");
      restart(img, "is-wiggle");
    }
  }

  btn.addEventListener("click", function () {
    show((index + 1) % QUOTES.length, true);
  });

  [bubble, img].forEach(function (el) {
    el.addEventListener("animationend", function (e) {
      if (e.target === el) el.classList.remove("is-popping", "is-wiggle");
    });
  });

  show(0, true);
})();

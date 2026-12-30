(function () {
  "use strict";

  const postcard = document.getElementById("postcard");
  const flipHint = document.getElementById("flipHint");
  const againBtn = document.getElementById("againBtn");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- باز و بسته کردن کارت ---------- */
  let isOpen = false;

  function toggleCard(force) {
    isOpen = typeof force === "boolean" ? force : !isOpen;
    postcard.classList.toggle("open", isOpen);
    postcard.setAttribute("aria-pressed", String(isOpen));
    flipHint.classList.toggle("hide", isOpen);
    if (isOpen && !reduceMotion) burstConfetti();
  }

  postcard.addEventListener("click", function () {
    toggleCard();
  });

  postcard.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleCard();
    }
  });

  againBtn.addEventListener("click", function () {
    toggleCard(false);
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  // اگر لینک با #open باز شود، کارت از همان ابتدا باز است
  if (window.location.hash === "#open") {
    toggleCard(true);
  }

  /* ---------- کاغذرنگی هنگام باز شدن ---------- */
  function burstConfetti() {
    const rect = postcard.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ["#e9b949", "#d63443", "#2e8b57", "#fdf5e6", "#7cc4e8", "#f6d98a"];
    const count = 70;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      const size = 6 + Math.random() * 8;
      piece.style.cssText =
        "position:fixed;z-index:99;pointer-events:none;left:0;top:0;" +
        "width:" + size + "px;height:" + (size * (0.5 + Math.random())) + "px;" +
        "background:" + colors[i % colors.length] + ";" +
        "border-radius:" + (Math.random() > 0.6 ? "50%" : "2px") + ";" +
        "opacity:0.95;will-change:transform,opacity;";
      document.body.appendChild(piece);

      const angle = Math.random() * Math.PI * 2;
      const dist = 80 + Math.random() * 260;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 60;

      piece.animate(
        [
          { transform: "translate(" + cx + "px," + cy + "px) rotate(0deg) scale(0.6)", opacity: 1 },
          {
            transform:
              "translate(" + (cx + dx) + "px," + (cy + dy + 160) + "px) rotate(" +
              (Math.random() * 720 - 360) + "deg) scale(1)",
            opacity: 0
          }
        ],
        { duration: 900 + Math.random() * 700, easing: "cubic-bezier(.2,.7,.3,1)" }
      ).onfinish = function () {
        piece.remove();
      };
    }
  }

  /* ---------- برف ---------- */
  const canvas = document.getElementById("snow");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, flakes = [];
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      const target = Math.min(170, Math.floor((W * H) / 11000));
      flakes = [];
      for (let i = 0; i < target; i++) {
        flakes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: 1 + Math.random() * 2.8,
          speed: 0.4 + Math.random() * 1.3,
          drift: (Math.random() - 0.5) * 0.7,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.35 + Math.random() * 0.55
        });
      }
    }

    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speed;
        f.x += f.drift + Math.sin(t / 1800 + f.phase) * 0.35;
        if (f.y > H + 6) {
          f.y = -6;
          f.x = Math.random() * W;
        }
        if (f.x < -10) f.x = W + 10;
        if (f.x > W + 10) f.x = -10;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255," + f.alpha + ")";
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    let resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    });

    resize();
    requestAnimationFrame(draw);
  }
})();


function changeGreeting() {
    const text = document.getElementById("greeting");

    let randomIndex = Math.floor(Math.random() * greetings.length);

    text.innerText = greetings[randomIndex];
}
function changeGreeting() {
    const text = document.getElementById("greeting");

    text.classList.add("change");

    setTimeout(() => {
        let randomIndex = Math.floor(Math.random() * greetings.length);

        text.innerText = greetings[randomIndex];

        text.classList.remove("change");
    }, 300);
}

const postcard = document.getElementById("postcard");
const againBtn = document.getElementById("againBtn");
const flipHint = document.getElementById("flipHint");

const greeting = document.getElementById("greeting");
const message = document.getElementById("message");

// پیام‌های مختلف کریسمس
const christmasMessages = [
    {
        title: "کریسمس مبارک! 🎄",
        text: "امیدوارم این روزهای سرد، پر از گرمای لبخندت باشه. آرزو می‌کنم سال جدید پر از آرامش، سلامتی و عشق باشه. 🌟"
    },
    {
        title: "جادوی کریسمس مبارک! ✨",
        text: "امیدوارم جادوی این شب قشنگ تمام آرزوهای کوچیک و بزرگت رو به حقیقت تبدیل کنه. همیشه بخند و بدرخش! ❤️"
    },
    {
        title: "یک دنیا آرزو برای تو! 🎁",
        text: "آرزو می‌کنم سال جدید برات پر از اتفاق‌های غیرمنتظره‌ی قشنگ، آدم‌های دوست‌داشتنی و لحظه‌های فراموش‌نشدنی باشه."
    },
    {
        title: "بهترین‌ها سهم تو! ❄️",
        text: "امیدوارم هیچ زمستونی نتونه گرمای قلبت رو کم کنه و همیشه دلیلی برای لبخند زدن داشته باشی."
    },
    {
        title: "ستاره‌ی زندگی‌ات بدرخشه! ⭐",
        text: "برات روزهایی روشن‌تر از ستاره‌های کریسمس، قلبی آروم‌تر از برف و عشقی بی‌پایان آرزو می‌کنم."
    },
    {
        title: "Merry Christmas! 🎅",
        text: "May your days be filled with love, laughter, beautiful memories and endless happiness. You deserve all the magic in the world! ❤️"
    }
];

let lastMessage = -1;

// انتخاب پیام تصادفی بدون تکرار پشت سر هم
function changeMessage() {

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * christmasMessages.length);
    } while (randomIndex === lastMessage);

    lastMessage = randomIndex;

    greeting.style.opacity = "0";
    message.style.opacity = "0";

    setTimeout(() => {

        greeting.textContent = christmasMessages[randomIndex].title;
        message.textContent = christmasMessages[randomIndex].text;

        greeting.style.opacity = "1";
        message.style.opacity = "1";

    }, 300);
}

// باز و بسته کردن کارت
function togglePostcard() {

    const isOpen = postcard.classList.toggle("is-open");

    postcard.setAttribute("aria-pressed", isOpen);

    if (isOpen) {
        changeMessage();
        flipHint.textContent = "یک پیام مخصوص تو 💌";
    } else {
        flipHint.textContent = "برای دیدن پیام تبریک، روی کارت کلیک کن 💌";
    }
}

// کلیک روی کارت
postcard.addEventListener("click", togglePostcard);

// پشتیبانی از کیبورد
postcard.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        togglePostcard();
    }
});

// دکمه مشاهده دوباره
againBtn.addEventListener("click", () => {

    postcard.classList.remove("is-open");
    postcard.setAttribute("aria-pressed", "false");

    flipHint.textContent = "برای دیدن پیام جدید، روی کارت کلیک کن 💌";

    changeMessage();
});

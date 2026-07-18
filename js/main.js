/* ========================================================
   1. CHỨC NĂNG NÚT THẢ SAO (LIKE BUTTON)
======================================================== */
const likeBtn = document.getElementById("like-btn");
const likeCountSpan = document.getElementById("like-count");
const likeIcon = likeBtn.querySelector("i");

// Lấy số lượt thích hiện tại từ LocalStorage (nếu chưa có thì mặc định là 12)
let currentLikes = parseInt(localStorage.getItem("portfolio_likes") || "12");
let hasLiked = localStorage.getItem("portfolio_has_liked") === "true";

// Khởi tạo giao diện ban đầu
likeCountSpan.textContent = currentLikes;
if (hasLiked) {
  likeIcon.style.color = "var(--accent-color)"; // Đổi màu sao nếu đã like
}

// Bắt sự kiện khi click vào nút Like
likeBtn.addEventListener("click", () => {
  if (!hasLiked) {
    // Nếu chưa like -> Tăng 1, đổi màu, đánh dấu là đã like
    currentLikes++;
    hasLiked = true;
    likeIcon.style.color = "var(--accent-color)";

    // Thêm hiệu ứng nảy nhẹ cho icon (Animation)
    likeIcon.style.transform = "scale(1.3)";
    setTimeout(() => {
      likeIcon.style.transform = "scale(1)";
    }, 200);
  } else {
    // Nếu đã like rồi mà click lại -> Bỏ like (Giảm 1)
    currentLikes--;
    hasLiked = false;
    likeIcon.style.color = ""; // Trả về màu mặc định
  }

  // Cập nhật lên màn hình
  likeCountSpan.textContent = currentLikes;

  // Lưu vào bộ nhớ trình duyệt để F5 không bị mất
  localStorage.setItem("portfolio_likes", currentLikes);
  localStorage.setItem("portfolio_has_liked", hasLiked);
});

/* ========================================================
   2. CHỨC NĂNG ĐỔI GIAO DIỆN (THEME TOGGLE - SÁNG/TỐI)
======================================================== */
const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = themeToggleBtn.querySelector("i");
const htmlElement = document.documentElement; // Lấy thẻ <html>

// Kiểm tra xem người dùng đã chọn theme gì trước đó chưa
const savedTheme = localStorage.getItem("portfolio_theme");

// Nếu trước đó họ chọn light mode, thì áp dụng ngay khi load trang
if (savedTheme === "light") {
  htmlElement.setAttribute("data-theme", "light");
  themeIcon.classList.replace("fa-moon", "fa-sun"); // Đổi icon sang mặt trời
}

// Bắt sự kiện khi click nút đổi theme
themeToggleBtn.addEventListener("click", () => {
  const currentTheme = htmlElement.getAttribute("data-theme");

  if (currentTheme === "dark") {
    // Đang là Dark -> Chuyển sang Light
    htmlElement.setAttribute("data-theme", "light");
    themeIcon.classList.replace("fa-moon", "fa-sun"); // Icon mặt trời
    localStorage.setItem("portfolio_theme", "light");
  } else {
    // Đang là Light -> Chuyển về Dark
    htmlElement.setAttribute("data-theme", "dark");
    themeIcon.classList.replace("fa-sun", "fa-moon"); // Icon mặt trăng
    localStorage.setItem("portfolio_theme", "dark");
  }
});
/* ========================================================
   AAA CINEMATIC VFX ENGINE (CANVAS 2D + GSAP)
======================================================== */
const magicBtn = document.getElementById("magic-btn");
const viewport = document.getElementById("cinematic-viewport");
const closeBtn = document.getElementById("close-cinematic");
const canvas = document.getElementById("vfx-canvas");
const ctx = canvas.getContext("2d", { alpha: true });
const flashOverlay = document.getElementById("global-flash");

let w, h;
let animationFrameId;

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

// --- KHO CHỨA HẠT (PARTICLES) ---
const stars = [];
const meteors = [];
const dustParticles = [];
let shockwave = { radius: 0, alpha: 0, thickness: 0, x: 0, y: 0 };

function initStars() {
  stars.length = 0;
  for (let i = 0; i < 300; i++) {
    stars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.5,
      alpha: Math.random(),
      twinkleSpd: Math.random() * 0.02 + 0.005,
      layer: Math.floor(Math.random() * 4) + 1,
    });
  }
}

// --- VÒNG LẶP RENDER (CANVAS) ---
function render() {
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "lighter";

  // Vẽ sao nền
  stars.forEach((s) => {
    s.alpha += s.twinkleSpd;
    if (s.alpha > 1 || s.alpha < 0.1) s.twinkleSpd *= -1;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.shadowBlur = s.layer === 2 ? 4 : 0;
    ctx.shadowColor = "#fff";
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(s.alpha)})`;
    ctx.fill();
  });
  ctx.shadowBlur = 0;

  // Vẽ sao băng (GSAP cập nhật x, y)
  meteors.forEach((m) => {
    ctx.beginPath();
    ctx.moveTo(m.x, m.y);
    ctx.lineTo(m.x + m.tailX, m.y + m.tailY);
    let grad = ctx.createLinearGradient(m.x, m.y, m.x + m.tailX, m.y + m.tailY);
    grad.addColorStop(0, m.color + m.alpha + ")");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = m.thickness;
    ctx.shadowBlur = m.glow;
    ctx.shadowColor = "#4df0e1";
    ctx.stroke();
  });

  // Vẽ Shockwave (GSAP cập nhật radius, alpha)
  if (shockwave.alpha > 0) {
    ctx.beginPath();
    ctx.arc(shockwave.x, shockwave.y, shockwave.radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255, 255, 255, ${shockwave.alpha})`;
    ctx.lineWidth = shockwave.thickness;
    ctx.shadowBlur = 30;
    ctx.shadowColor = "#fff";
    ctx.stroke();
  }

  // Vẽ Bụi ma thuật
  for (let i = dustParticles.length - 1; i >= 0; i--) {
    let p = dustParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.96;
    p.vy *= 0.96; // Giảm tốc
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(77, 240, 225, ${p.alpha})`;
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#4df0e1";
    ctx.fill();
  }
  ctx.shadowBlur = 0;

  animationFrameId = requestAnimationFrame(render);
}

// --- LOGIC PHÉP THUẬT VỚI GSAP ---
function spawnMeteor(isGiant = false) {
  let m = {
    x: Math.random() * w * 0.5 + w * 0.5, // Nửa phải màn hình
    y: -100,
    tailX: 100,
    tailY: -100, // Chiều dài đuôi ban đầu
    alpha: 1,
    glow: isGiant ? 50 : 10,
    thickness: isGiant ? 8 : Math.random() * 2 + 1,
    color: isGiant ? "rgba(255,255,255," : "rgba(77,240,225,",
  };
  meteors.push(m);

  // Dùng GSAP để nội suy quãng đường bay (Cực mượt)
  gsap.to(m, {
    x: m.x - (isGiant ? 1500 : 800),
    y: m.y + (isGiant ? 1500 : 800),
    tailX: isGiant ? 400 : 150,
    tailY: isGiant ? -400 : -150,
    duration: isGiant ? 1.5 : Math.random() * 1.5 + 1,
    ease: isGiant ? "power2.in" : "none",
    onComplete: () => {
      meteors.splice(meteors.indexOf(m), 1);
      if (isGiant) triggerMagicBurst(m.x, m.y); // Nổ khi bay xong
    },
  });
}

function triggerMagicBurst(ex, ey) {
  // 1. Flash chớp lóa toàn màn hình
  gsap.fromTo(
    flashOverlay,
    { opacity: 0.8 },
    { opacity: 0, duration: 2, ease: "power2.out" },
  );

  // 2. Shockwave lan tỏa (GSAP scale bán kính)
  shockwave = { x: ex, y: ey, radius: 10, alpha: 1, thickness: 30 };
  gsap.to(shockwave, {
    radius: window.innerWidth * 0.8,
    alpha: 0,
    thickness: 0,
    duration: 2.5,
    ease: "expo.out",
  });

  // 3. Sinh Glowing Dust
  dustParticles.length = 0;
  for (let i = 0; i < 100; i++) {
    let angle = Math.random() * Math.PI * 2;
    let speed = Math.random() * 15 + 5;
    let dust = {
      x: ex,
      y: ey,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      r: Math.random() * 3 + 1,
    };
    dustParticles.push(dust);
    // GSAP fade out hạt bụi
    gsap.to(dust, {
      alpha: 0,
      duration: Math.random() * 2 + 1,
      ease: "power1.inOut",
    });
  }
}

// --- TIMELINE ĐẠO DIỄN TOÀN BỘ (GSAP MASTER TIMELINE) ---
let cinematicTimeline = gsap.timeline({ paused: true });
let meteorInterval;

function buildTimeline() {
  cinematicTimeline.clear();

  // Lấy các phần tử cần thiết ngoài viewport (Main, Header, Footer)
  const pageElements = ["header", "main", "footer"];

  cinematicTimeline
    // Phase 1: Méo mó thực tại (Camera Shake & Blur)
    .to(
      pageElements,
      {
        scale: 0.9,
        filter: "blur(10px) brightness(0.3)",
        opacity: 0.2,
        y: 50,
        duration: 0.8,
        ease: "power2.inOut",
      },
      0,
    )

    // Phase 2: Mở Viewport và Fade bầu trời đêm
    .set(viewport, { autoAlpha: 1 }, 0.5)
    .to(".arctic-sky", { opacity: 1, duration: 2, ease: "power1.inOut" }, 0.5)

    // Phase 3 & 4: Khởi động Canvas (Stars) và Cực quang
    .call(
      () => {
        initStars();
        if (!animationFrameId) render();
      },
      null,
      1,
    )
    .to(
      ".aurora-container",
      { opacity: 1, duration: 3, ease: "power2.inOut" },
      1.5,
    )

    // Phase 6: Bắt đầu mưa sao băng ngẫu nhiên
    .call(
      () => {
        meteorInterval = setInterval(() => {
          if (Math.random() < 0.3) spawnMeteor(false);
        }, 500);
      },
      null,
      4,
    )

    // Phase 7: Giant Meteor xuất hiện sau 8 giây
    .call(
      () => {
        spawnMeteor(true); // Thiên thạch khổng lồ
        // Rung lắc nhẹ toàn trang bằng GSAP Wiggle (giả lập bằng chuỗi chuyển động)
        gsap.to(viewport, { y: 10, yoyo: true, repeat: 5, duration: 0.1 });
      },
      null,
      8,
    );
}

// --- KÍCH HOẠT NÚT ---
magicBtn.addEventListener("click", (e) => {
  e.preventDefault();
  buildTimeline();
  cinematicTimeline.play();
});

closeBtn.addEventListener("click", () => {
  // Đảo ngược timeline để tắt dần êm ái
  gsap.to(["header", "main", "footer"], {
    scale: 1,
    filter: "blur(0px) brightness(1)",
    opacity: 1,
    y: 0,
    duration: 1,
  });
  gsap.to(viewport, { autoAlpha: 0, duration: 0.5 });
  clearInterval(meteorInterval);
  setTimeout(() => {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
    meteors.length = 0;
  }, 1000);
});

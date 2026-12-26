(function () {
  "use strict";

  var COPY = {
    en: {
      pageTitle: "tiennp: Frontend Craft & Interactive Playground",
      metaDesc: "A playful static portfolio showcasing frontend engineering, spring physics, GPU-friendly motion, bilingual interfaces, and Cloudflare edge delivery.",
      skipLink: "Skip to main content",
      navLab: "Playground",
      navCraft: "Process",
      navStack: "Stack",
      heroWord1: "Playful",
      heroWord2: "interfaces",
      heroLine2: "built to move fast",
      heroSubtitle: "Interactive frontend craft, crisp TypeScript systems, and smooth edge delivery engineered to feel snappy on every screen.",
      heroCta: "Open the playground",
      toyboxHint: "Drag, toss, or tap the blocks inside the canvas.",
      labHeading: "Hands-on motion experiments",
      labCopy: "Test four GPU-friendly interaction techniques running in plain HTML, CSS, and vanilla JavaScript with zero runtime frameworks.",
      tabSpring: "Spring physics",
      tabMagnetic: "Magnetic field",
      tabTilt: "Spatial tilt",
      tabRibbon: "Velocity ribbon",
      springHint: "Pull the handle anywhere and release to watch it snap back.",
      springStiffness: "Stiffness",
      springDamping: "Damping",
      springMass: "Mass",
      springDisplacement: "Offset",
      springSpeed: "Velocity",
      springCurveLabel: "Predicted response curve for the current spring parameters.",
      magneticHint: "Glide across the grid to bend every vector. Click or tap to emit a wave.",
      tiltCardTitle: "Depth from pure transforms",
      tiltCardBody: "Layered Z translation, specular sheen, and clamped pointer rotation stay locked at sixty frames without extra paint work.",
      ribbonPhrase: "Crisp motion  *  Accessible UI  *  TypeScript craft  *  Cloudflare edge  *  Crisp motion  *  Accessible UI  *  TypeScript craft  *  Cloudflare edge  *  Crisp motion  *  Accessible UI  *  TypeScript craft  *  Cloudflare edge  *  Crisp motion  *  Accessible UI  *  TypeScript craft  *  Cloudflare edge  *",
      ribbonHint: "Sweep your pointer left or right, or scroll past, to push the typography faster.",
      craftHeading: "From raw markup to global speed",
      craftCopy: "Every interface passes through four deliberate stages. Select a step or scroll through to inspect how the preview transforms.",
      phase1Title: "Semantic structure",
      phase1Body: "Keyboard navigation, accessible landmarks, and clean document flow come before visual polish.",
      phase1Status: "Stage focus: landmark outline and tab order",
      phase2Title: "Clear bilingual typography",
      phase2Body: "Balanced display and body type tuned for both English rhythm and crisp Vietnamese diacritics.",
      phase2Status: "Stage focus: display scale and reading contrast",
      phase3Title: "Purposeful GPU motion",
      phase3Body: "Only transform, opacity, and clip-path animate, pausing automatically when off-screen or reduced motion is preferred.",
      phase3Status: "Stage focus: compositor transforms and easing",
      phase4Title: "Global edge delivery",
      phase4Body: "Static assets, security headers, and smart cache rules served globally through Cloudflare Pages.",
      phase4Status: "Stage focus: cached edge response with zero runtime bundle",
      previewHeadline: "Interfaces built to delight",
      previewSub: "Clean hierarchy before effects.",
      previewCard1Title: "Responsive layout",
      previewCard1Sub: "Fluid from phone to wide display",
      previewCard2Title: "Fast paint",
      previewCard2Sub: "Zero framework overhead",
      stackHeading: "Tools behind the work",
      stackCopy: "Public technical focus areas spanning frontend engineering, edge platforms, mobile bridges, and automated browser checks.",
      stack1Title: "Frontend and motion",
      stack1Desc: "React, Next.js, TypeScript, Tailwind CSS, Vite, Framer Motion, Base UI, accessible component systems, Canvas physics, and bilingual i18n interfaces.",
      stack2Title: "Edge, cloud, and data",
      stack2Desc: "Cloudflare Pages and Workers, OpenNext adapters, Supabase, Firebase, Drizzle ORM, Better Auth, and strict Zod schema validation.",
      stack3Title: "Mobile and open source",
      stack3Desc: "Cross-platform apps with Capacitor, CLI developer tooling, and open-source Android Gradle compatibility fixes contributed to capacitor-community/fcm.",
      stack4Title: "Quality and performance",
      stack4Desc: "Playwright end-to-end checks, Vitest, strict TypeScript configs, Core Web Vitals budgets, and GPU-composited animation loops.",
      nodeFrontend: "Frontend",
      nodeEdge: "Edge & Data",
      nodeMobile: "Mobile & OSS",
      nodeQuality: "Quality",
      diagramHint: "Hover or focus any row to highlight how the layers connect.",
      finaleHeading: "More experiments live on GitHub",
      finaleCopy: "This public site stays lean and static while new frontend sketches and open-source fixes ship regularly.",
      finaleCta: "Visit GitHub profile",
      confettiLabel: "Confetti burst mode",
      footerNote: "Static HTML, CSS, and vanilla JavaScript. Zero tracking, zero runtime bloat."
    },
    vi: {
      pageTitle: "tiennp: Kỹ thuật Frontend & Sân chơi Tương tác",
      metaDesc: "Portfolio tĩnh vui nhộn trình diễn kỹ năng frontend, vật lý lò xo, animation mượt 60fps, giao diện song ngữ và triển khai trên Cloudflare Pages.",
      skipLink: "Chuyển tới nội dung chính",
      navLab: "Sân chơi",
      navCraft: "Quy trình",
      navStack: "Công nghệ",
      heroWord1: "Giao diện",
      heroWord2: "vui nhộn",
      heroLine2: "mượt mà từng khung hình",
      heroSubtitle: "Kỹ thuật frontend giàu tương tác, kiến trúc TypeScript chặt chẽ và tốc độ phản hồi nhanh trên mọi thiết bị.",
      heroCta: "Mở sân chơi tương tác",
      toyboxHint: "Kéo, tung hoặc chạm vào các khối ngay trong khung.",
      labHeading: "Thử nghiệm chuyển động trực tiếp",
      labCopy: "Tự tay nghịch bốn kỹ thuật tương tác tối ưu GPU bằng HTML, CSS và JavaScript thuần, không kèm thư viện nặng.",
      tabSpring: "Vật lý lò xo",
      tabMagnetic: "Từ trường",
      tabTilt: "Góc nghiêng 3D",
      tabRibbon: "Dải chữ tốc độ",
      springHint: "Kéo nút tròn đi bất cứ đâu rồi thả tay để xem độ nảy.",
      springStiffness: "Độ cứng",
      springDamping: "Độ giảm chấn",
      springMass: "Khối lượng",
      springDisplacement: "Độ lệch",
      springSpeed: "Vận tốc",
      springCurveLabel: "Đường cong phản hồi dự kiến theo thông số hiện tại.",
      magneticHint: "Rê con trỏ trên lưới để uốn cong các thanh từ. Nhấp để tạo sóng lan.",
      tiltCardTitle: "Chiều sâu từ phép biến đổi",
      tiltCardBody: "Kết hợp dịch chuyển trục Z, ánh sáng lướt nhẹ và góc xoay giới hạn để giữ tốc độ mượt mà không tốn công vẽ lại.",
      ribbonPhrase: "Chuyển động mượt  *  Giao diện dễ dùng  *  TypeScript chuẩn  *  Cloudflare edge  *  Chuyển động mượt  *  Giao diện dễ dùng  *  TypeScript chuẩn  *  Cloudflare edge  *  Chuyển động mượt  *  Giao diện dễ dùng  *  TypeScript chuẩn  *  Cloudflare edge  *  Chuyển động mượt  *  Giao diện dễ dùng  *  TypeScript chuẩn  *  Cloudflare edge  *",
      ribbonHint: "Lướt con trỏ qua lại hoặc cuộn trang để đẩy dải chữ chạy nhanh hơn.",
      craftHeading: "Từ cấu trúc thô đến tốc độ toàn cầu",
      craftCopy: "Mỗi giao diện đều đi qua bốn bước rõ ràng. Chọn một bước hoặc cuộn xuống để xem bản xem trước thay đổi.",
      phase1Title: "Cấu trúc ngữ nghĩa",
      phase1Body: "Điều hướng bàn phím, vùng ngữ nghĩa rõ ràng và luồng tài liệu mạch lạc luôn được làm trước khi trang trí.",
      phase1Status: "Trọng tâm: khung cấu trúc và thứ tự Tab",
      phase2Title: "Typography song ngữ rõ nét",
      phase2Body: "Phối cặp phông chữ cân đối, tối ưu cả nhịp tiếng Anh lẫn dấu tiếng Việt sắc nét.",
      phase2Status: "Trọng tâm: tỷ lệ chữ hiển thị và độ tương phản",
      phase3Title: "Chuyển động GPU có chủ đích",
      phase3Body: "Chỉ animate transform, opacity và clip-path; tự tạm dừng khi rời màn hình hoặc bật giảm chuyển động.",
      phase3Status: "Trọng tâm: biến đổi trên compositor và easing mượt",
      phase4Title: "Phân phối tại biên toàn cầu",
      phase4Body: "Tài nguyên tĩnh, header bảo mật và cache thông minh phục vụ nhanh qua mạng lưới Cloudflare Pages.",
      phase4Status: "Trọng tâm: cache tại edge với gói tài nguyên siêu nhẹ",
      previewHeadline: "Giao diện tạo hứng thú",
      previewSub: "Phân cấp rõ ràng trước hiệu ứng.",
      previewCard1Title: "Bố cục linh hoạt",
      previewCard1Sub: "Gọn đẹp từ điện thoại đến màn lớn",
      previewCard2Title: "Hiển thị tức thì",
      previewCard2Sub: "Không gánh nặng framework",
      stackHeading: "Công nghệ phía sau sản phẩm",
      stackCopy: "Các mảng kỹ thuật công khai gồm phát triển frontend, nền tảng edge, kết nối di động và kiểm thử tự động.",
      stack1Title: "Frontend và chuyển động",
      stack1Desc: "React, Next.js, TypeScript, Tailwind CSS, Vite, Framer Motion, Base UI, component dễ tiếp cận, Canvas vật lý và đa ngôn ngữ.",
      stack2Title: "Edge, đám mây và dữ liệu",
      stack2Desc: "Cloudflare Pages và Workers, OpenNext, Supabase, Firebase, Drizzle ORM, Better Auth và kiểm tra schema với Zod.",
      stack3Title: "Di động và mã nguồn mở",
      stack3Desc: "Ứng dụng đa nền tảng với Capacitor, công cụ CLI cho lập trình viên và bản sửa tương thích Android Gradle gửi lên capacitor-community/fcm.",
      stack4Title: "Chất lượng và hiệu năng",
      stack4Desc: "Kiểm thử đầu cuối với Playwright, Vitest, cấu hình TypeScript nghiêm ngặt, tối ưu Core Web Vitals và animation 60fps.",
      nodeFrontend: "Frontend",
      nodeEdge: "Edge & Dữ liệu",
      nodeMobile: "Di động & OSS",
      nodeQuality: "Chất lượng",
      diagramHint: "Di chuột hoặc focus vào từng dòng để xem các lớp liên kết.",
      finaleHeading: "Khám phá thêm trên GitHub",
      finaleCopy: "Trang công khai này luôn giữ ở dạng tĩnh siêu gọn nhẹ, còn các thử nghiệm frontend mới sẽ được cập nhật thường xuyên.",
      finaleCta: "Mở trang GitHub",
      confettiLabel: "Chế độ pháo giấy vật lý",
      footerNote: "HTML, CSS và JavaScript thuần. Không theo dõi người dùng, không dư thừa thư viện."
    }
  };

  var PHASE_ORDER = ["structure", "type", "motion", "edge"];
  var PHASE_STATUS_KEY = {
    structure: "phase1Status",
    type: "phase2Status",
    motion: "phase3Status",
    edge: "phase4Status"
  };

  var prefersReducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  var currentLang = document.documentElement.getAttribute("lang") === "vi" ? "vi" : "en";
  var currentTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  var currentPhase = "structure";
  var activeLab = "spring";
  var confettiMode = false;

  var themeListeners = [];

  function readCssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  /* Language Controller */
  function applyLanguage(lang) {
    currentLang = lang === "vi" ? "vi" : "en";
    var dict = COPY[currentLang];
    document.documentElement.setAttribute("lang", currentLang);
    document.title = dict.pageTitle;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        nodes[i].textContent = dict[key];
      }
    }

    var statusEl = document.getElementById("preview-status");
    if (statusEl) {
      statusEl.textContent = dict[PHASE_STATUS_KEY[currentPhase]];
    }

    var langBtns = document.querySelectorAll("[data-lang-btn]");
    for (var j = 0; j < langBtns.length; j++) {
      var btnLang = langBtns[j].getAttribute("data-lang-btn");
      langBtns[j].setAttribute("aria-pressed", btnLang === currentLang ? "true" : "false");
    }

    try {
      localStorage.setItem("tiennp-lang", currentLang);
    } catch (e) {}
  }

  /* Theme Controller */
  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", currentTheme);

    var toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.setAttribute("aria-checked", currentTheme === "dark" ? "true" : "false");
    }

    var metaTheme = document.getElementById("meta-theme-color");
    if (metaTheme) {
      metaTheme.setAttribute("content", currentTheme === "dark" ? "#0F1115" : "#F7F7F2");
    }

    try {
      localStorage.setItem("tiennp-theme", currentTheme);
    } catch (e) {}

    for (var i = 0; i < themeListeners.length; i++) {
      themeListeners[i](currentTheme);
    }
  }

  /* Header Scroll Surface */
  function initHeaderScroll() {
    var header = document.getElementById("site-header");
    if (!header) return;
    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* Hero Emblem Spin & Magnetic CTA */
  function initHeroMicroInteractions() {
    var token = document.getElementById("hero-token");
    if (token) {
      token.addEventListener("click", function () {
        token.classList.remove("is-spinning");
        void token.offsetWidth;
        token.classList.add("is-spinning");
        if (confettiMode && !prefersReducedMotion) {
          var rect = token.getBoundingClientRect();
          launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 42);
        }
      });
    }

    var cta = document.getElementById("hero-cta");
    if (cta && !prefersReducedMotion) {
      cta.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        var rect = cta.getBoundingClientRect();
        var dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        var dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        cta.style.transform = "translate3d(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px,0)";
      });
      cta.addEventListener("pointerleave", function () {
        cta.style.transform = "translate3d(0,0,0)";
      });
    }
  }

  /* Hero Kinetic Toybox Canvas */
  function initHeroToybox() {
    var canvas = document.getElementById("hero-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var dpr = 1;
    var visible = true;
    var rafId = 0;
    var bodies = [];
    var pointer = { x: -9999, y: -9999, active: false, down: false, dragIndex: -1, lastX: 0, lastY: 0, vx: 0, vy: 0 };

    var LABELS = [
      { text: "React", kind: "pill", w: 102, h: 46, colorSlot: "accent" },
      { text: "TS", kind: "circle", r: 34, colorSlot: "lime" },
      { text: "60fps", kind: "pill", w: 98, h: 44, colorSlot: "tangerine" },
      { text: "Edge", kind: "pill", w: 92, h: 44, colorSlot: "sky" },
      { text: "Next.js", kind: "pill", w: 112, h: 46, colorSlot: "ink" },
      { text: "CSS", kind: "circle", r: 32, colorSlot: "accent" },
      { text: "Motion", kind: "pill", w: 108, h: 46, colorSlot: "lime" },
      { text: "Vite", kind: "square", w: 68, h: 52, colorSlot: "tangerine" },
      { text: "UI", kind: "circle", r: 30, colorSlot: "sky" },
      { text: "i18n", kind: "pill", w: 88, h: 44, colorSlot: "ink" },
      { text: "SVG", kind: "square", w: 72, h: 50, colorSlot: "accent" },
      { text: "Zod", kind: "circle", r: 31, colorSlot: "lime" }
    ];

    function getPalette() {
      var isDark = currentTheme === "dark";
      return {
        bg: readCssVar("--surface-elevated") || (isDark ? "#1D212B" : "#FFFFFF"),
        grid: readCssVar("--grid-line") || "rgba(17,19,24,0.08)",
        accent: { bg: isDark ? "#C6FF33" : "#1F44FF", fg: isDark ? "#111318" : "#FFFFFF" },
        lime: { bg: isDark ? "#38BDF8" : "#C6FF33", fg: "#111318" },
        tangerine: { bg: isDark ? "#FF6B3D" : "#FF5624", fg: "#FFFFFF" },
        sky: { bg: isDark ? "#1F44FF" : "#0EA5E9", fg: "#FFFFFF" },
        ink: { bg: isDark ? "#F4F4EF" : "#111318", fg: isDark ? "#111318" : "#F7F7F2" }
      };
    }

    function createBodies() {
      bodies = [];
      var mobile = width < 560;
      var scale = mobile ? 0.78 : 1;
      var count = mobile ? 8 : LABELS.length;
      for (var i = 0; i < count; i++) {
        var spec = LABELS[i];
        var w = Math.round((spec.w || spec.r * 2) * scale);
        var h = Math.round((spec.h || spec.r * 2) * scale);
        var r = spec.r ? Math.round(spec.r * scale) : 0;
        var rx = spec.kind === "circle" ? r : w * 0.52;
        var ry = spec.kind === "circle" ? r : h * 0.52;
        var cols = mobile ? 3 : 6;
        var col = i % cols;
        var row = Math.floor(i / cols);
        var usableW = Math.max(180, width - 110);
        var x = 55 + ((col + 0.5) / cols) * usableW;
        var y = 66 + row * (mobile ? 82 : 88) + (Math.cos(i * 1.7) * 8);
        bodies.push({
          text: spec.text,
          kind: spec.kind,
          w: w,
          h: h,
          r: r,
          rx: rx,
          ry: ry,
          hitR: Math.max(rx, ry),
          colorSlot: spec.colorSlot,
          x: clamp(x, rx + 14, width - rx - 14),
          y: clamp(y, ry + 14, height - ry - 14),
          vx: Math.sin(i * 3.1) * 28,
          vy: 0,
          angle: Math.sin(i * 1.9) * 0.08,
          va: Math.cos(i * 2.3) * 0.12
        });
      }
    }

    var wasMobile = false;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      width = Math.max(280, Math.round(rect.width));
      height = Math.max(240, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var isMobile = width < 560;
      if (bodies.length === 0 || isMobile !== wasMobile) {
        wasMobile = isMobile;
        createBodies();
      } else {
        for (var i = 0; i < bodies.length; i++) {
          bodies[i].x = clamp(bodies[i].x, bodies[i].rx + 12, width - bodies[i].rx - 12);
          bodies[i].y = clamp(bodies[i].y, bodies[i].ry + 12, height - bodies[i].ry - 12);
        }
      }
      draw();
    }

    function step(dt) {
      var gravity = 520;
      var damping = 0.992;
      var bounce = 0.62;

      for (var i = 0; i < bodies.length; i++) {
        var b = bodies[i];
        if (pointer.dragIndex === i) {
          b.x = pointer.x;
          b.y = pointer.y;
          b.vx = clamp(pointer.vx, -900, 900);
          b.vy = clamp(pointer.vy, -900, 900);
          b.va *= 0.9;
          continue;
        }

        b.vy += gravity * dt;

        if (pointer.active && !pointer.down) {
          var dx = b.x - pointer.x;
          var dy = b.y - pointer.y;
          var dist = Math.hypot(dx, dy);
          var repelRange = 128;
          if (dist > 1 && dist < repelRange) {
            var force = ((repelRange - dist) / repelRange) * 780;
            b.vx += (dx / dist) * force * dt;
            b.vy += (dy / dist) * force * dt;
          }
        }

        b.vx *= damping;
        b.vy *= damping;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.angle += b.va * dt;
        b.va *= 0.985;

        var padX = b.rx + 4;
        var padY = b.ry + 4;

        if (b.x < padX + 10) {
          b.x = padX + 10;
          b.vx = Math.abs(b.vx) * bounce;
          b.va += b.vy * 0.002;
        } else if (b.x > width - padX - 10) {
          b.x = width - padX - 10;
          b.vx = -Math.abs(b.vx) * bounce;
          b.va -= b.vy * 0.002;
        }

        if (b.y < padY + 10) {
          b.y = padY + 10;
          b.vy = Math.abs(b.vy) * bounce;
        } else if (b.y > height - padY - 10) {
          b.y = height - padY - 10;
          if (Math.abs(b.vy) < 42) {
            b.vy = 0;
            b.vx *= 0.92;
            b.angle *= 0.94;
          } else {
            b.vy = -Math.abs(b.vy) * bounce;
          }
        }
      }

      /* Pairwise box-aware collision separation so pills never overlap */
      for (var pass = 0; pass < 3; pass++) {
        for (var aIdx = 0; aIdx < bodies.length; aIdx++) {
          for (var bIdx = aIdx + 1; bIdx < bodies.length; bIdx++) {
            var a = bodies[aIdx];
            var c = bodies[bIdx];
            var dx2 = c.x - a.x;
            var dy2 = c.y - a.y;
            var overlapX = (a.rx + c.rx + 6) - Math.abs(dx2);
            var overlapY = (a.ry + c.ry + 6) - Math.abs(dy2);
            if (overlapX > 0 && overlapY > 0) {
              var nx = 0;
              var ny = 0;
              var push = 0;
              if (overlapX < overlapY) {
                nx = dx2 >= 0 ? 1 : -1;
                push = overlapX * 0.5;
              } else {
                ny = dy2 >= 0 ? 1 : -1;
                push = overlapY * 0.5;
              }
              if (pointer.dragIndex !== aIdx) {
                a.x -= nx * push;
                a.y -= ny * push;
              }
              if (pointer.dragIndex !== bIdx) {
                c.x += nx * push;
                c.y += ny * push;
              }
              if (pass === 0) {
                var rvx = c.vx - a.vx;
                var rvy = c.vy - a.vy;
                var velAlongNormal = rvx * nx + rvy * ny;
                if (velAlongNormal < 0) {
                  var impulse = -0.68 * velAlongNormal;
                  if (pointer.dragIndex !== aIdx) {
                    a.vx -= impulse * nx;
                    a.vy -= impulse * ny;
                  }
                  if (pointer.dragIndex !== bIdx) {
                    c.vx += impulse * nx;
                    c.vy += impulse * ny;
                  }
                }
              }
              a.x = clamp(a.x, a.rx + 12, width - a.rx - 12);
              a.y = clamp(a.y, a.ry + 12, height - a.ry - 12);
              c.x = clamp(c.x, c.rx + 12, width - c.rx - 12);
              c.y = clamp(c.y, c.ry + 12, height - c.ry - 12);
            }
          }
        }
      }
    }

    function drawRoundedRect(x, y, w, h, r) {
      var rx = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rx, y);
      ctx.lineTo(x + w - rx, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + rx);
      ctx.lineTo(x + w, y + h - rx);
      ctx.quadraticCurveTo(x + w, y + h, x + w - rx, y + h);
      ctx.lineTo(x + rx, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - rx);
      ctx.lineTo(x, y + rx);
      ctx.quadraticCurveTo(x, y, x + rx, y);
      ctx.closePath();
    }

    function draw() {
      var pal = getPalette();
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, width, height);

      /* Subtle blueprint grid */
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      var stepSize = 36;
      for (var gx = stepSize; gx < width; gx += stepSize) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (var gy = stepSize; gy < height; gy += stepSize) {
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = (width < 560 ? "700 13px" : "700 15px") + ' "Be Vietnam Pro", system-ui, sans-serif';

      for (var i = 0; i < bodies.length; i++) {
        var b = bodies[i];
        var colors = pal[b.colorSlot];
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle);

        ctx.fillStyle = colors.bg;
        if (b.kind === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, b.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (b.kind === "square") {
          drawRoundedRect(-b.w / 2, -b.h / 2, b.w, b.h, 14);
          ctx.fill();
        } else {
          drawRoundedRect(-b.w / 2, -b.h / 2, b.w, b.h, b.h / 2);
          ctx.fill();
        }

        ctx.fillStyle = colors.fg;
        ctx.fillText(b.text, 0, 1);
        ctx.restore();
      }
    }

    var lastTime = performance.now();
    function loop(now) {
      if (!visible || document.hidden || prefersReducedMotion) {
        rafId = 0;
        return;
      }
      var dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;
      step(dt);
      draw();
      rafId = requestAnimationFrame(loop);
    }

    function startLoop() {
      if (!rafId && visible && !document.hidden && !prefersReducedMotion) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    }

    function localPoint(e) {
      var rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    canvas.addEventListener("pointerdown", function (e) {
      var pt = localPoint(e);
      pointer.active = true;
      pointer.down = true;
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.lastX = pt.x;
      pointer.lastY = pt.y;
      pointer.vx = 0;
      pointer.vy = 0;
      pointer.dragIndex = -1;

      for (var i = bodies.length - 1; i >= 0; i--) {
        if (Math.hypot(pt.x - bodies[i].x, pt.y - bodies[i].y) <= bodies[i].hitR + 8) {
          pointer.dragIndex = i;
          canvas.setPointerCapture(e.pointerId);
          break;
        }
      }

      if (pointer.dragIndex === -1) {
        /* Tap ripple toss */
        for (var j = 0; j < bodies.length; j++) {
          var b = bodies[j];
          var dx = b.x - pt.x;
          var dy = b.y - pt.y;
          var dist = Math.max(24, Math.hypot(dx, dy));
          if (dist < 280) {
            b.vx += (dx / dist) * 320;
            b.vy -= 360 * (1 - dist / 340);
            b.va += (Math.random() - 0.5) * 4;
          }
        }
      }
    });

    canvas.addEventListener("pointermove", function (e) {
      var pt = localPoint(e);
      pointer.vx = (pt.x - pointer.lastX) * 42;
      pointer.vy = (pt.y - pointer.lastY) * 42;
      pointer.lastX = pt.x;
      pointer.lastY = pt.y;
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.active = true;
    });

    function releasePointer() {
      pointer.down = false;
      pointer.dragIndex = -1;
    }

    canvas.addEventListener("pointerup", releasePointer);
    canvas.addEventListener("pointercancel", releasePointer);
    canvas.addEventListener("pointerleave", function () {
      pointer.active = false;
      releasePointer();
    });

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) startLoop();
      }, { threshold: 0.05 });
      io.observe(canvas);
    }

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && visible) startLoop();
    });

    window.addEventListener("resize", resize);
    themeListeners.push(function () {
      draw();
    });

    resize();
    startLoop();
  }

  /* Spring Physics Lab */
  function initSpringLab() {
    var arena = document.getElementById("spring-arena");
    var puck = document.getElementById("spring-puck");
    var trailPath = document.getElementById("spring-trail");
    var stepPath = document.getElementById("step-response-path");
    var stiffnessInput = document.getElementById("stiffness-range");
    var dampingInput = document.getElementById("damping-range");
    var massInput = document.getElementById("mass-range");
    var stiffnessOut = document.getElementById("stiffness-out");
    var dampingOut = document.getElementById("damping-out");
    var massOut = document.getElementById("mass-out");
    var offsetOut = document.getElementById("spring-offset-out");
    var speedOut = document.getElementById("spring-speed-out");

    if (!arena || !puck || !stiffnessInput) return;

    var state = { x: 0, y: 0, vx: 0, vy: 0, dragging: false };
    var rafId = 0;

    function getParams() {
      return {
        k: parseFloat(stiffnessInput.value),
        c: parseFloat(dampingInput.value),
        m: parseFloat(massInput.value)
      };
    }

    function updateStepCurve() {
      var p = getParams();
      stiffnessOut.textContent = String(p.k);
      dampingOut.textContent = String(p.c);
      massOut.textContent = p.m.toFixed(1);

      var pos = 0;
      var vel = 0;
      var dt = 0.012;
      var d = "";
      for (var i = 0; i <= 140; i++) {
        var force = -p.k * (pos - 1) - p.c * vel;
        vel += (force / p.m) * dt;
        pos += vel * dt;
        var px = (i / 140) * 280;
        var py = clamp(76 - pos * 46, 6, 82);
        d += (i === 0 ? "M " : " L ") + px.toFixed(1) + " " + py.toFixed(1);
      }
      stepPath.setAttribute("d", d);
    }

    function render() {
      puck.style.transform = "translate3d(" + state.x.toFixed(2) + "px," + state.y.toFixed(2) + "px,0)";
      var offsetPx = Math.round(Math.hypot(state.x, state.y));
      var speedPx = Math.round(Math.hypot(state.vx, state.vy));
      offsetOut.textContent = offsetPx + " px";
      speedOut.textContent = speedPx + " px/s";

      if (trailPath) {
        var rect = arena.getBoundingClientRect();
        var sx = rect.width ? (state.x / rect.width) * 600 : 0;
        var sy = rect.height ? (state.y / rect.height) * 320 : 0;
        trailPath.setAttribute("d", "M 300 160 L " + (300 + sx).toFixed(1) + " " + (160 + sy).toFixed(1));
      }
    }

    function tick() {
      if (state.dragging) {
        rafId = 0;
        return;
      }
      var p = getParams();
      var dt = 1 / 60;
      var fx = -p.k * state.x - p.c * state.vx;
      var fy = -p.k * state.y - p.c * state.vy;
      state.vx += (fx / p.m) * dt;
      state.vy += (fy / p.m) * dt;
      state.x += state.vx * dt;
      state.y += state.vy * dt;

      if (Math.hypot(state.x, state.y) < 0.2 && Math.hypot(state.vx, state.vy) < 1) {
        state.x = 0;
        state.y = 0;
        state.vx = 0;
        state.vy = 0;
        render();
        rafId = 0;
        return;
      }

      render();
      rafId = requestAnimationFrame(tick);
    }

    function nudgeSpring() {
      if (prefersReducedMotion) return;
      state.x = 92;
      state.y = -48;
      state.vx = 0;
      state.vy = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    puck.addEventListener("pointerdown", function (e) {
      state.dragging = true;
      state.vx = 0;
      state.vy = 0;
      puck.setPointerCapture(e.pointerId);
    });

    puck.addEventListener("pointermove", function (e) {
      if (!state.dragging) return;
      var rect = arena.getBoundingClientRect();
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2;
      state.x = clamp(e.clientX - cx, -rect.width * 0.42, rect.width * 0.42);
      state.y = clamp(e.clientY - cy, -rect.height * 0.36, rect.height * 0.36);
      render();
    });

    function endDrag() {
      if (!state.dragging) return;
      state.dragging = false;
      if (prefersReducedMotion) {
        state.x = 0;
        state.y = 0;
        render();
      } else if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    puck.addEventListener("pointerup", endDrag);
    puck.addEventListener("pointercancel", endDrag);

    [stiffnessInput, dampingInput, massInput].forEach(function (el) {
      el.addEventListener("input", updateStepCurve);
      el.addEventListener("change", nudgeSpring);
    });

    updateStepCurve();
    render();
  }

  /* Magnetic Vector Field Lab */
  function initMagneticLab() {
    var canvas = document.getElementById("magnetic-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var dpr = 1;
    var pointer = { x: -9999, y: -9999, active: false };
    var ripples = [];
    var rafId = 0;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      if (rect.width === 0) return;
      width = Math.round(rect.width);
      height = Math.round(rect.height || 410);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    }

    function draw(now) {
      if (width === 0) return;
      var isDark = currentTheme === "dark";
      var bg = readCssVar("--surface-elevated") || (isDark ? "#1D212B" : "#FFFFFF");
      var accent = readCssVar("--accent") || (isDark ? "#C6FF33" : "#1F44FF");
      var baseInk = isDark ? "rgba(244,244,239,0.28)" : "rgba(17,19,24,0.22)";

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      var spacing = width < 600 ? 40 : 46;
      var cols = Math.floor(width / spacing);
      var rows = Math.floor(height / spacing);
      var offsetX = (width - (cols - 1) * spacing) / 2;
      var offsetY = (height - (rows - 1) * spacing) / 2;

      /* Cull finished ripples */
      ripples = ripples.filter(function (r) {
        return now - r.t < 900;
      });

      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var x = offsetX + c * spacing;
          var y = offsetY + r * spacing;
          var angle = 0;
          var energy = 0;

          if (pointer.active) {
            var dx = pointer.x - x;
            var dy = pointer.y - y;
            var dist = Math.hypot(dx, dy);
            angle = Math.atan2(dy, dx);
            energy = Math.max(0, 1 - dist / 260);
          } else {
            angle = Math.sin((x + y) * 0.01) * 0.5;
          }

          for (var i = 0; i < ripples.length; i++) {
            var rip = ripples[i];
            var age = (now - rip.t) / 900;
            var radius = age * 460;
            var d = Math.hypot(x - rip.x, y - rip.y);
            var band = Math.max(0, 1 - Math.abs(d - radius) / 56);
            energy = Math.min(1, energy + band * (1 - age));
            angle += band * 1.4;
          }

          var len = 14 + energy * 16;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(angle);
          ctx.lineCap = "round";
          ctx.lineWidth = 3 + energy * 2.5;
          ctx.strokeStyle = energy > 0.25 ? accent : baseInk;
          ctx.beginPath();
          ctx.moveTo(-len / 2, 0);
          ctx.lineTo(len / 2, 0);
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    function loop(now) {
      if (activeLab !== "magnetic" || document.hidden) {
        rafId = 0;
        return;
      }
      draw(now);
      if (ripples.length > 0) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    }

    function schedule() {
      if (!rafId && activeLab === "magnetic") {
        rafId = requestAnimationFrame(loop);
      }
    }

    canvas.addEventListener("pointermove", function (e) {
      var rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      draw(performance.now());
    });

    canvas.addEventListener("pointerdown", function (e) {
      var rect = canvas.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
      if (!prefersReducedMotion) {
        ripples.push({ x: x, y: y, t: performance.now() });
        schedule();
      } else {
        draw(performance.now());
      }
    });

    canvas.addEventListener("pointerleave", function () {
      pointer.active = false;
      draw(performance.now());
    });

    window.addEventListener("resize", resize);
    themeListeners.push(function () {
      draw(performance.now());
    });

    return { resize: resize, schedule: schedule };
  }

  /* Spatial 3D Tilt Lab */
  function initTiltLab() {
    var stage = document.getElementById("tilt-stage");
    var plane = document.getElementById("tilt-plane");
    var sheen = document.getElementById("tilt-sheen");
    var coords = document.getElementById("tilt-coords");
    if (!stage || !plane || !sheen || !coords) return;

    var targetX = 0;
    var targetY = 0;
    var curX = 0;
    var curY = 0;
    var rafId = 0;

    function animate() {
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      plane.style.transform =
        "rotateX(" + curX.toFixed(2) + "deg) rotateY(" + curY.toFixed(2) + "deg)";
      coords.textContent =
        "X " + curX.toFixed(1) + " deg / Y " + curY.toFixed(1) + " deg";

      if (Math.abs(targetX - curX) > 0.05 || Math.abs(targetY - curY) > 0.05) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    }

    stage.addEventListener("pointermove", function (e) {
      if (prefersReducedMotion) return;
      var rect = stage.getBoundingClientRect();
      var nx = (e.clientX - rect.left) / rect.width - 0.5;
      var ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetY = clamp(nx * 24, -14, 14);
      targetX = clamp(-ny * 20, -12, 12);
      sheen.style.setProperty("--mx", ((nx + 0.5) * 100).toFixed(1) + "%");
      sheen.style.setProperty("--my", ((ny + 0.5) * 100).toFixed(1) + "%");
      if (!rafId) rafId = requestAnimationFrame(animate);
    });

    stage.addEventListener("pointerleave", function () {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(animate);
    });
  }

  /* Kinetic Velocity Ribbon Lab */
  function initRibbonLab() {
    var stage = document.getElementById("ribbon-stage");
    var textPath = document.getElementById("ribbon-textpath");
    var speedOut = document.getElementById("ribbon-speed-out");
    if (!stage || !textPath || !speedOut) return;

    var offset = 0;
    var velocity = 0.032;
    var baseVelocity = 0.032;
    var lastX = null;
    var lastScrollY = window.scrollY;
    var rafId = 0;

    function tick() {
      if (activeLab !== "ribbon" || document.hidden || prefersReducedMotion) {
        rafId = 0;
        return;
      }
      offset = (offset + velocity) % 24;
      if (offset > 0) offset -= 24;
      textPath.setAttribute("startOffset", offset.toFixed(2) + "%");
      velocity += (baseVelocity - velocity) * 0.06;
      var mult = Math.max(0.2, Math.abs(velocity) / baseVelocity);
      speedOut.textContent = mult.toFixed(1) + "x";
      rafId = requestAnimationFrame(tick);
    }

    function start() {
      if (!rafId && activeLab === "ribbon" && !prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    }

    stage.addEventListener("pointermove", function (e) {
      if (lastX !== null) {
        var delta = e.clientX - lastX;
        velocity = clamp(velocity - delta * 0.008, -0.45, 0.45);
      }
      lastX = e.clientX;
      start();
    });

    stage.addEventListener("pointerleave", function () {
      lastX = null;
    });

    window.addEventListener("scroll", function () {
      if (activeLab !== "ribbon") return;
      var dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      velocity = clamp(velocity + dy * 0.0014, -0.45, 0.45);
      start();
    }, { passive: true });

    return { start: start };
  }

  /* Lab Tab Switching */
  function initLabTabs(magneticApi, ribbonApi) {
    var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-lab-tab]"));
    var panels = Array.prototype.slice.call(document.querySelectorAll("[data-lab-panel]"));

    function selectTab(name, focusTab) {
      activeLab = name;
      tabs.forEach(function (t) {
        var selected = t.getAttribute("data-lab-tab") === name;
        t.setAttribute("aria-selected", selected ? "true" : "false");
        t.setAttribute("tabindex", selected ? "0" : "-1");
        if (selected && focusTab) t.focus();
      });
      panels.forEach(function (p) {
        p.hidden = p.getAttribute("data-lab-panel") !== name;
      });

      if (name === "magnetic" && magneticApi) {
        requestAnimationFrame(function () {
          magneticApi.resize();
          magneticApi.schedule();
        });
      }
      if (name === "ribbon" && ribbonApi) {
        ribbonApi.start();
      }
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        selectTab(tab.getAttribute("data-lab-tab"), false);
      });
      tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          selectTab(tabs[(idx + 1) % tabs.length].getAttribute("data-lab-tab"), true);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          selectTab(tabs[(idx - 1 + tabs.length) % tabs.length].getAttribute("data-lab-tab"), true);
        }
      });
    });
  }

  /* Craft Progression Sequence */
  function initCraftSequence() {
    var preview = document.getElementById("craft-preview");
    var statusEl = document.getElementById("preview-status");
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-phase-item]"));
    var btns = Array.prototype.slice.call(document.querySelectorAll("[data-phase-btn]"));
    if (!preview || items.length === 0) return;

    function setPhase(phase) {
      if (PHASE_ORDER.indexOf(phase) === -1) return;
      currentPhase = phase;
      preview.setAttribute("data-phase", phase);
      if (statusEl) {
        statusEl.textContent = COPY[currentLang][PHASE_STATUS_KEY[phase]];
      }
      items.forEach(function (item) {
        item.classList.toggle("is-active", item.getAttribute("data-phase-item") === phase);
      });
      btns.forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-phase-btn") === phase ? "true" : "false");
      });
    }

    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setPhase(btn.getAttribute("data-phase-btn"));
      });
    });

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        var best = null;
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            if (!best || entries[i].intersectionRatio > best.intersectionRatio) {
              best = entries[i];
            }
          }
        }
        if (best) {
          setPhase(best.target.getAttribute("data-phase-item"));
        }
      }, { rootMargin: "-30% 0px -35% 0px", threshold: [0.3, 0.6] });

      items.forEach(function (el) {
        io.observe(el);
      });
    }
  }

  /* Stack Architecture Diagram Sync */
  function initStackDiagram() {
    var rows = Array.prototype.slice.call(document.querySelectorAll("[data-stack-domain]"));
    var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-node]"));
    var wires = Array.prototype.slice.call(document.querySelectorAll("[data-wire]"));
    if (rows.length === 0) return;

    function highlight(domain) {
      rows.forEach(function (r) {
        r.classList.toggle("is-highlighted", r.getAttribute("data-stack-domain") === domain);
      });
      nodes.forEach(function (n) {
        n.classList.toggle("is-active", n.getAttribute("data-node") === domain);
      });
      wires.forEach(function (w) {
        var tokens = (w.getAttribute("data-wire") || "").split(/\s+/);
        w.classList.toggle("is-active", tokens.indexOf(domain) !== -1);
      });
    }

    rows.forEach(function (row) {
      var domain = row.getAttribute("data-stack-domain");
      row.addEventListener("mouseenter", function () { highlight(domain); });
      row.addEventListener("focus", function () { highlight(domain); });
      row.addEventListener("click", function () { highlight(domain); });
    });

    highlight("frontend");
  }

  /* Confetti Physics Overlay */
  var confettiCanvas = document.getElementById("confetti-canvas");
  var confettiCtx = confettiCanvas ? confettiCanvas.getContext("2d") : null;
  var particles = [];
  var confettiRaf = 0;

  function resizeConfetti() {
    if (!confettiCanvas || !confettiCtx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = Math.round(window.innerWidth * dpr);
    confettiCanvas.height = Math.round(window.innerHeight * dpr);
    confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function launchConfetti(originX, originY, count) {
    if (!confettiCtx || prefersReducedMotion) return;
    resizeConfetti();
    var palette = ["#1F44FF", "#C6FF33", "#FF5624", "#0EA5E9", "#F4F4EF"];
    for (var i = 0; i < count; i++) {
      var angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      var speed = 260 + Math.random() * 520;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        w: 8 + Math.random() * 8,
        h: 5 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 11,
        color: palette[i % palette.length],
        life: 1
      });
    }
    if (!confettiRaf) confettiRaf = requestAnimationFrame(stepConfetti);
  }

  function stepConfetti() {
    if (!confettiCtx) return;
    confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    var dt = 1 / 60;
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.vy += 860 * dt;
      p.vx *= 0.99;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;
      p.life -= 0.008;

      if (p.life <= 0 || p.y > window.innerHeight + 30) {
        particles.splice(i, 1);
        continue;
      }

      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.life);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      confettiCtx.restore();
    }

    if (particles.length > 0) {
      confettiRaf = requestAnimationFrame(stepConfetti);
    } else {
      confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      confettiRaf = 0;
    }
  }

  function initConfettiAndEasterEgg() {
    var sw = document.getElementById("confetti-switch");
    var swLabel = document.getElementById("confetti-lbl");
    if (sw) {
      function toggleConfetti() {
        confettiMode = !confettiMode;
        sw.setAttribute("aria-checked", confettiMode ? "true" : "false");
        if (confettiMode) {
          var rect = sw.getBoundingClientRect();
          launchConfetti(rect.left + rect.width / 2, rect.top, 64);
        }
      }
      sw.addEventListener("click", toggleConfetti);
      if (swLabel) {
        swLabel.addEventListener("click", toggleConfetti);
      }
    }

    /* Konami code Easter egg */
    var seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    var idx = 0;
    window.addEventListener("keydown", function (e) {
      var key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === seq[idx]) {
        idx += 1;
        if (idx === seq.length) {
          idx = 0;
          launchConfetti(window.innerWidth * 0.5, window.innerHeight * 0.35, 96);
        }
      } else {
        idx = key === seq[0] ? 1 : 0;
      }
    });

    window.addEventListener("resize", resizeConfetti);
  }

  /* Bootstrap */
  document.addEventListener("DOMContentLoaded", function () {
    var langBtns = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener("click", function () {
        applyLanguage(this.getAttribute("data-lang-btn"));
      });
    }

    var themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      });
    }

    applyTheme(currentTheme);
    applyLanguage(currentLang);
    initHeaderScroll();
    initHeroMicroInteractions();
    initHeroToybox();
    initSpringLab();
    var magneticApi = initMagneticLab();
    initTiltLab();
    var ribbonApi = initRibbonLab();
    initLabTabs(magneticApi, ribbonApi);
    initCraftSequence();
    initStackDiagram();
    initConfettiAndEasterEgg();
  });
})();

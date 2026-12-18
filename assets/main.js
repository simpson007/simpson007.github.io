(function () {
  const dict = {
    zh: {
      navWork: "作品",
      navAlso: "实践",
      navSkills: "技能",
      navContact: "联系",
      statusText: "在线 · 欢迎交流",
      heroEyebrow: "FULL-STACK & AI APPLICATION ENGINEER",
      heroClaim: "专注前端架构、流式交互与 AI 应用的端到端工程落地。",
      heroPillar1: "设计并实现过基于 fetch + ReadableStream 的 SSE 流式渲染引擎，以及 15+ 节点可视化工作流编排画布；",
      heroPillar2: "独立构建具备状态机、实体管理与叙事校验的 Go + Vue 3 AI 文字冒险引擎《宿命之下》；",
      heroPillar3: "具备完整的服务端与容器化部署能力，5 个个人全栈作品与双机加密监控体系均已公网在线运行。",
      ctaWork: "查看开源与线上作品",
      ctaContact: "联系邮箱",
      metaFocusLabel: "主要方向",
      metaFocusVal: "全栈开发 · AI 应用 · Agent 工程",
      metaStackLabel: "核心技术栈",
      metaLiveLabel: "线上验证",
      metaLiveVal: "5 个容器化作品 · 双机 EasyTier + 探针监控",
      metaMailLabel: "联系邮箱",
      workTitle: "代表作品与线上演示",
      workDesc: "所有项目均已完成容器化构建与公网 HTTPS 部署，可直接在线体验交互或查阅工程源码。",
      p1Tag: "AI 叙事引擎",
      p1Name: "宿命之下（FateBound）",
      p1Desc: "基于 Go + Vue 3 构建的 AI 交互式文字冒险引擎。在服务端独立实现状态机推进、实体管理、长上下文摘要压缩、叙事一致性校验与可插拔模组（mods/FateBound），将 LLM 自由文本与确定性业务状态彻底解耦。",
      p2Tag: "实时通信 + AI 流式助手",
      p2Desc: "多人实时通信与 @AI 流式助手聊天室。实现多房间 Socket.IO 广播、游客转注册漏斗、流式回复与原地重试、接口分级限流，以及 Docker + Nginx + Cloudflare Tunnel 生产部署链路。",
      p3Tag: "有状态 Agent · 离线评测",
      p3Desc: "面向生产环境的 Python/FastAPI Agent 工程模板：集成 LangGraph 原生 interrupt() / Command(resume) 人工审批状态机、Self-RAG 查询重写、BM25 + 向量 RRF 混合检索、SSE 流式接口与 20 题离线评测套件。",
      p4Tag: "多栈代码认读与校验",
      p4Desc: "面向多技术栈工程师的代码认读训练工具。所有技术论断均通过 Zod 绑定官方文档 URL 强校验以约束幻觉，结合 Shiki 静态语法高亮与 BYOK AI 助教，提升跨语言阅读效率。",
      p5Tag: "纯前端 · 本地计算",
      p5Desc: "纯浏览器端运行的开发者效率工具箱，所有处理均在本地完成、无数据上传。采用配置驱动注册表与组件按需懒加载架构，覆盖 12 类编解码、格式化与日常研发工具，内置中英文切换。",
      btnLive: "在线演示 ↗",
      btnApiDocs: "在线演练 ↗",
      btnCode: "查看源码 ↗",
      alsoTitle: "更多工程实践与技术沉淀",
      alsoDesc: "除线上 Web 服务外，在跨端应用测试、轻量运维基础设施及长期技术写作方面也有完整产出。",
      also1Desc: "跨平台个人记账应用，支持 CSV/XLSX 导入、PaddleOCR 账单截图识别、LLM 自动分类，以及 41 组共 424 项 Vitest + fast-check 属性测试。",
      also2Title: "双机加密组网与自动化监控体系",
      also2Desc: "双节点 2C2G 资源治理实践：EasyTier 4ms 加密直连、本地 buildx 跨架构打包、哪吒探针持续监测 5 站点 HTTP 200 与本地 SMTP 告警转发。",
      also3Title: "技术博客（2020 – 2026）",
      also3Desc: "持续六年的工程实践记录，覆盖 Vue/React 前端架构、全栈工程化、SSE 流式解析、Hybrid RAG 检索与 Agent 状态机设计。",
      skillsTitle: "核心技能与项目映射",
      skillsDesc: "点击任意技术标签，即可高亮展示它在哪些线上作品中实际落地（再次点击取消筛选）。",
      sg1: "前端架构与复杂交互",
      sg2: "服务端与 AI Agent 工程",
      sg3: "数据存储与生产运维",
      skillHintDefault: "当前展示全部作品 · 点击上方任意技术标签可联动高亮对应项目",
      skillReset: "重置筛选",
      contactTitle: "欢迎通过邮件交流技术与合作。",
      contactDesc: "关于项目细节、技术交流或合作意向，欢迎直接发邮件至以下地址。",
      copyEmailLabel: "复制邮箱：",
      sendMail: "发送邮件 ↗",
      footerStatus: "服务监控",
      copiedToast: "已复制邮箱：yy993418465@gmail.com",
      skillMatched: (label, count) => `已高亮「${label}」相关项目（共 ${count} 个）· 向上滑动可查看`,
    },
    en: {
      navWork: "Work",
      navAlso: "More",
      navSkills: "Skills",
      navContact: "Contact",
      statusText: "Online · Open to Connect",
      heroEyebrow: "FULL-STACK & AI APPLICATION ENGINEER",
      heroClaim: "Focused on frontend architecture, streaming interfaces, and end-to-end AI application delivery.",
      heroPillar1: "Built custom fetch + ReadableStream SSE streaming engines and a 15+ node visual workflow canvas;",
      heroPillar2: "Engineered FateBound, a Go + Vue 3 AI narrative engine with deterministic state progression and validation;",
      heroPillar3: "Shipped and self-hosted 5 live full-stack apps backed by encrypted dual-node infrastructure and automated alerts.",
      ctaWork: "Explore Live Projects",
      ctaContact: "Contact",
      metaFocusLabel: "Focus",
      metaFocusVal: "Full-Stack · AI Apps · Agent Engineering",
      metaStackLabel: "Core Stack",
      metaLiveLabel: "Production Proof",
      metaLiveVal: "5 Containerized Apps · EasyTier + Nezha Probe",
      metaMailLabel: "Email",
      workTitle: "Selected Projects & Live Demos",
      workDesc: "Every project below is containerized and deployed over HTTPS — ready to test live or inspect on GitHub.",
      p1Tag: "AI Narrative Engine",
      p1Name: "FateBound (宿命之下)",
      p1Desc: "An LLM-driven interactive text-adventure engine in Go + Vue 3. Implements deterministic state/entity managers, long-context compression, narrative validation, and pluggable story mods (mods/FateBound).",
      p2Tag: "Realtime + AI Assistant",
      p2Desc: "Full-stack multiplayer & @AI streaming chat room with multi-room Socket.IO broadcasting, guest-to-user funnel, in-place retry, rate limiting, and Docker + Nginx + Cloudflare Tunnel deployment.",
      p3Tag: "Stateful Agent · Offline Eval",
      p3Desc: "Production-oriented Python/FastAPI agent starter combining native LangGraph interrupt() / Command(resume) HITL approvals, Self-RAG query rewriting, Hybrid BM25 + Vector RRF retrieval, SSE streaming, and a 20-case eval suite.",
      p4Tag: "Multi-Stack Code Reading",
      p4Desc: "A code-reading trainer for multi-stack engineers. Every claim is Zod-validated against official documentation URLs to prevent hallucination, paired with Shiki syntax highlighting and a BYOK AI tutor.",
      p5Tag: "Client-Side · Local Compute",
      p5Desc: "100% in-browser developer toolbox with zero server uploads. Config-driven registry with lazy-loaded modules spanning 12 daily engineering utility categories and i18n support.",
      btnLive: "Live Demo ↗",
      btnApiDocs: "Live Workbench ↗",
      btnCode: "Source Code ↗",
      alsoTitle: "Additional Engineering & Writing",
      alsoDesc: "Beyond live web services: cross-platform property testing, lightweight ops infrastructure, and 6 years of technical writing.",
      also1Desc: "Cross-platform personal finance app with CSV/XLSX import, PaddleOCR receipt parsing, LLM categorization, and 424 Vitest + fast-check property tests.",
      also2Title: "Dual-Node Encrypted Mesh & Automated Monitoring",
      also2Desc: "Resource-efficient 2C2G ops: EasyTier 4ms P2P mesh, cross-compiled amd64 Docker builds, Nezha v1 HTTP 200 probes, and local SMTP alerting.",
      also3Title: "Technical Blog (2020 – 2026)",
      also3Desc: "Six years of engineering field notes covering Vue/React architecture, full-stack systems, SSE streaming, Hybrid RAG retrieval, and agent state machines.",
      skillsTitle: "Core Skills & Project Mapping",
      skillsDesc: "Click any skill tag below to highlight the shipped projects where it was used in production.",
      sg1: "Frontend Architecture & Interaction",
      sg2: "Backend & AI Agent Engineering",
      sg3: "Data & Production Infrastructure",
      skillHintDefault: "Showing all projects · Click any skill tag above to highlight matching work",
      skillReset: "Reset Filter",
      contactTitle: "Get in touch via email.",
      contactDesc: "Feel free to reach out for project discussions, technical exchanges, or collaboration.",
      copyEmailLabel: "Copy Email: ",
      sendMail: "Send Email ↗",
      footerStatus: "Status Monitor",
      copiedToast: "Copied email: yy993418465@gmail.com",
      skillMatched: (label, count) => `Highlighted ${count} project(s) using "${label}" · Scroll up to view`,
    },
  };

  let currentLang = "zh";
  let activeSkill = null;
  let typeTimer = null;

  const langToggle = document.getElementById("langToggle");
  const skillHint = document.getElementById("skillHint");
  const skillReset = document.getElementById("skillReset");
  const skillChips = Array.from(document.querySelectorAll(".skill-chip"));
  const projectCards = Array.from(document.querySelectorAll("[data-skills]"));
  const readProgress = document.getElementById("readProgress");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const toastEl = document.getElementById("toast");
  const typewriterEl = document.getElementById("typewriterText");

  function runTypewriter(text) {
    clearInterval(typeTimer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      typewriterEl.textContent = text;
      return;
    }
    let idx = 0;
    typewriterEl.textContent = "";
    typeTimer = setInterval(() => {
      idx += 1;
      typewriterEl.textContent = text.slice(0, idx);
      if (idx >= text.length) clearInterval(typeTimer);
    }, 42);
  }

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    langToggle.textContent = lang === "zh" ? "EN" : "中文";
    const pack = dict[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (pack[key]) el.textContent = pack[key];
    });
    if (activeSkill) {
      const chip = skillChips.find((c) => c.dataset.skill === activeSkill);
      if (chip) updateSkillFilter(activeSkill, chip.textContent);
    }
  }

  function updateSkillFilter(skillKey, label) {
    let matched = 0;
    projectCards.forEach((card) => {
      const list = (card.dataset.skills || "").split(",");
      const hit = list.includes(skillKey);
      card.classList.toggle("is-highlighted", hit);
      card.classList.toggle("is-dimmed", !hit);
      if (hit) matched += 1;
    });
    skillHint.textContent = dict[currentLang].skillMatched(label, matched);
    skillReset.hidden = false;
  }

  function clearSkillFilter() {
    activeSkill = null;
    skillChips.forEach((c) => c.classList.remove("is-active"));
    projectCards.forEach((card) => {
      card.classList.remove("is-highlighted", "is-dimmed");
    });
    skillHint.textContent = dict[currentLang].skillHintDefault;
    skillReset.hidden = true;
  }

  skillChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.dataset.skill;
      if (activeSkill === key) {
        clearSkillFilter();
        return;
      }
      activeSkill = key;
      skillChips.forEach((c) => c.classList.toggle("is-active", c === chip));
      updateSkillFilter(key, chip.textContent);
    });
  });

  skillReset.addEventListener("click", clearSkillFilter);

  langToggle.addEventListener("click", () => {
    applyLang(currentLang === "zh" ? "en" : "zh");
  });

  // 1. 顶部阅读进度线
  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      readProgress.style.width = `${pct}%`;
    },
    { passive: true }
  );

  // 2. 一键复制邮箱
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(dict[currentLang].copiedToast);
    } catch {
      showToast(email);
    }
  });

  // 3. 滚动显现 + 联系区打字机触发
  let typedOnce = false;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.classList.contains("contact-box") && !typedOnce) {
            typedOnce = true;
            runTypewriter(dict[currentLang].contactTitle);
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 4. 3D 卡片微倾 + 宣纸聚光追踪
  if (finePointer && !reducedMotion) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        card.style.transform = `perspective(900px) rotateX(${(-py * 3.2).toFixed(2)}deg) rotateY(${(px * 3.6).toFixed(2)}deg) translateY(-2px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });

    // 5. 磁吸按钮效果
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });

    // 6. 自定义墨点跟随光标
    const cursor = document.getElementById("customCursor");
    const cursorLabel = document.getElementById("cursorLabel");
    let cx = -100, cy = -100, tx = -100, ty = -100;

    window.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      cursor.classList.add("is-visible");
      const target = e.target.closest("[data-cursor]");
      if (target) {
        cursorLabel.textContent = target.getAttribute("data-cursor");
        cursor.classList.add("is-pill");
      } else {
        cursor.classList.remove("is-pill");
      }
    });

    document.addEventListener("mouseleave", () => {
      cursor.classList.remove("is-visible");
    });

    function animateCursor() {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);
  }

  // 7. 淡墨粒子连线与鼠标涟漪画布
  const canvas = document.getElementById("inkCanvas");
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const mouse = { x: -999, y: -999 };
    const ripples = [];

    const count = Math.min(46, Math.max(24, Math.floor((w * h) / 36000)));
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      r: 1.2 + Math.random() * 1.4,
    }));

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener("click", (e) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 4, alpha: 0.26 });
    });

    function drawCanvas() {
      ctx.clearRect(0, 0, w, h);

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.6;
        rp.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(166, 52, 41, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        if (rp.alpha < 0.01) ripples.splice(i, 1);
      }

      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(29, 27, 24, 0.14)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(29, 27, 24, ${((1 - d / 135) * 0.08).toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < 165) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(166, 52, 41, ${((1 - md / 165) * 0.22).toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      requestAnimationFrame(drawCanvas);
    }

    requestAnimationFrame(drawCanvas);
  }
})();

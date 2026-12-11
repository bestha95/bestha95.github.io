/* =========================================================
   UNIVERSAL AI ASSISTANT (ALL PAGES)
   3-Tier Engine: Live Gemini API/Proxy -> Academic Profile &
   Scientific Math / Code Engine -> Wikipedia General Fallback
========================================================= */
(function () {
  if (window.__manjunathAIMounted) return;
  window.__manjunathAIMounted = true;

  // Optional: set your Cloudflare Worker / backend proxy URL for live Gemini 2.5 Flash
  const GEMINI_PROXY_URL = "";
  const RUNTIME_GEMINI_API_KEY = "";

  const WELCOME_TEXT =
    "Hi! I'm **Manjunath's AI Assistant**. Ask me about his **PhD thesis** (HROS–TMT ADC, KELT-9 b, ELT fiber positioning), **solve math** (e.g. `sqrt(144) + sin(pi/2)`), **request Python/LaTeX code**, or ask any general astronomy question.";

  const DEFAULT_FOLLOWUPS = [
    "What is your PhD thesis about?",
    "Show Python code to plot a transit light curve",
    "Solve 2^10 + sqrt(625)",
    "Tell me about the HROS-TMT ADC"
  ];

  const SYSTEM_INSTRUCTION = `You are a helpful, concise, and scientifically accurate AI assistant on Manjunath Bestha's personal academic website.
1. Represent Manjunath Bestha's academic profile accurately (Integrated M.Tech–PhD in Astronomical Instrumentation at IIA Bengaluru; PhD thesis submitted to University of Calcutta, awaiting defense 2026; B.Tech Mechanical Engineering; broadband ADC for HROS–TMT published in RASTI; exoplanet transmission spectroscopy of ultra-hot Jupiters like KELT-9 b using HCT HESP/HFOSC and Gemini South GHOST; MO-HRTS simulations; IAO Hanle systematics; ELT fiber positioning; Zemax, FreeCAD, OpenSCAD, CalculiX, Python, Astropy, DRAGONS, petitRADTRANS, PyEchelle; contact bestha95@gmail.com).
2. Accurately answer general questions, write clean code in fenced markdown blocks, and solve math step-by-step.`;

  const KNOWLEDGE_TOPICS = [
    {
      keywords: [["hros", 5], ["tmt", 5], ["adc", 6], ["dispersion corrector", 6], ["rasti", 5], ["prism", 4]],
      answer:
        "Manjunath designed a **broadband Atmospheric Dispersion Corrector (ADC)** for **HROS–TMT** (0.31–1.0 µm, residual dispersion < 0.25 arcsec up to 60° zenith angle), modeled in `Zemax OpticStudio` and published in **RAS Techniques and Instruments (RASTI)**.\n\nSee research.html#adc-tmt.",
      followups: ["How do you study KELT-9 b?", "What is your ELT fiber positioning work?"]
    },
    {
      keywords: [["kelt", 6], ["exoplanet", 5], ["ultra-hot", 5], ["atmosphere", 4], ["fe ii", 5], ["mo-hrts", 5], ["transit", 3]],
      answer:
        "Manjunath studies transiting exoplanet atmospheres—particularly **KELT-9 b** (possible Fe II signature, SNR ~ 3)—using the 2 m **Himalayan Chandra Telescope (HCT: HESP & HFOSC)** and develops **MO-HRTS** simulations.\n\nSee research.html#kelt9b-feii.",
      followups: ["Tell me about observational systematics", "Show Python code to plot a transit light curve"]
    },
    {
      keywords: [["systematic", 6], ["flexure", 5], ["hanle", 5], ["refraction", 4], ["mots", 5]],
      answer:
        "Manjunath characterizes **elevation-dependent flexure**, **atmospheric dispersion** (validated to ~20 mas at IAO Hanle), and field distortions affecting ground-based transmission spectroscopy.\n\nSee research.html#mots-systematics.",
      followups: ["How do you study KELT-9 b?", "What is your PhD thesis about?"]
    },
    {
      keywords: [["elt", 5], ["fiber", 5], ["positioning", 5], ["mechanical", 4], ["cad", 4], ["fea", 5], ["freecad", 5], ["calculix", 5]],
      answer:
        "Manjunath developed a **multi-functional fiber positioning concept for ELTs** (target allocation, collision avoidance, corrective optics) alongside optomechanical CAD & FEA in `FreeCAD`, `OpenSCAD`, and `CalculiX`.\n\nSee research.html#elt-fiber.",
      followups: ["What technical tools do you use?", "Tell me about the HROS-TMT ADC"]
    },
    {
      keywords: [["echelle", 6], ["littrow", 6], ["r4", 5], ["grating", 5], ["collimator", 5], ["spectrograph", 4]],
      answer:
        "Manjunath models **high-resolution echelle spectrographs** in `Zemax OpticStudio` (including R4 echelle gratings in Littrow configuration and triple-pass collimators) and simulates 2D spectral orders with `PyEchelle`.",
      followups: ["Tell me about the HROS-TMT ADC", "What technical tools do you use?"]
    },
    {
      keywords: [["tool", 5], ["software", 5], ["stack", 5], ["astropy", 5], ["dragons", 5], ["petitradtrans", 5], ["zemax", 4]],
      answer:
        "**Technical Stack:**\n- **Optical & Mechanical:** `Zemax OpticStudio`, `FreeCAD`, `OpenSCAD`, `CalculiX`\n- **Python & Astronomy:** `Astropy`, `Astroplan`, `ccdproc`, `NumPy`, `SciPy`, `Matplotlib`, `h5py`, Gemini `DRAGONS`, `petitRADTRANS`, `PyEchelle`\n- **Typesetting:** `LaTeX`, `TikZ`",
      followups: ["What is your PhD thesis about?", "How can I contact Manjunath?"]
    },
    {
      keywords: [["paper", 5], ["publication", 6], ["journal", 5], ["conference", 5], ["proceeding", 5], ["spie", 5]],
      answer:
        "Manjunath has peer-reviewed journal papers in **RASTI** and **A&A Letters**, multiple **Proc. SPIE** proceedings, and manuscripts in preparation.\n\nBrowse the full list on publications.html.",
      followups: ["What is your PhD thesis about?", "How can I contact Manjunath?"]
    },
    {
      keywords: [["contact", 6], ["email", 6], ["cv", 6], ["postdoc", 6], ["collaborat", 5]],
      answer:
        "Manjunath is open to **postdoctoral fellowships** and **research collaborations**.\n- **Email:** bestha95@gmail.com\n- **Contact:** contact.html\n- **CV:** cv/cv.pdf",
      followups: ["What is your PhD thesis about?", "What are your publications?"]
    },
    {
      keywords: [["phd", 5], ["thesis", 6], ["background", 4], ["iia", 5], ["calcutta", 5], ["who is", 5]],
      answer:
        "Manjunath Bestha completed the **Integrated M.Tech–PhD** in Astronomical Instrumentation at **IIA Bengaluru** and submitted his PhD thesis to the **University of Calcutta** (awaiting defense, 2026), bridging **HROS–TMT ADC optics**, **KELT-9 b spectroscopy**, **Hanle systematics**, and **ELT fiber positioning**.",
      followups: ["Tell me about the HROS-TMT ADC", "How do you study KELT-9 b?"]
    }
  ];

  const CODE_SNIPPETS = [
    {
      match: /(transit|light\s*curve|exoplanet).*(code|python|plot)|(code|python|plot).*(transit|light\s*curve)/i,
      answer:
        "Here is a clean Python snippet to plot a synthetic exoplanet transit light curve:\n\n```python\nimport numpy as np\nimport matplotlib.pyplot as plt\n\nphase = np.linspace(-0.05, 0.05, 400)\nflux = np.ones_like(phase)\nin_transit = np.abs(phase) < 0.015\nflux[in_transit] -= 0.012  # 1.2% transit depth\n\nplt.figure(figsize=(7, 4))\nplt.plot(phase, flux, lw=2)\nplt.xlabel('Orbital Phase')\nplt.ylabel('Relative Flux')\nplt.title('Synthetic Exoplanet Transit Light Curve')\nplt.grid(alpha=0.3)\nplt.show()\n```",
      followups: ["Solve 2^10 + sqrt(625)", "How do you study KELT-9 b?"]
    },
    {
      match: /(fits|astropy).*(code|python|open|read)|(code|python).*(fits|astropy)/i,
      answer:
        "Here is how to open a FITS spectrum or image using `astropy.io.fits`:\n\n```python\nfrom astropy.io import fits\n\nwith fits.open('spectrum.fits') as hdul:\n    hdul.info()\n    data = hdul[0].data\n    header = hdul[0].header\nprint('Shape:', data.shape)\n```",
      followups: ["Show Python code to plot a transit light curve", "What technical tools do you use?"]
    }
  ];

  function escapeHTML(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function inlineFormat(str) {
    return str
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/\b(bestha95@gmail\.com)\b/g, '<a href="mailto:$1">$1</a>')
      .replace(/\b(research\.html(?:#[a-z0-9-]+)?)\b/gi, '<a href="$1">$1</a>')
      .replace(/\b(publications\.html(?:#[a-z0-9-]+)?)\b/gi, '<a href="$1">$1</a>')
      .replace(/\b(contact\.html)\b/gi, '<a href="$1">$1</a>')
      .replace(/\b(cv\/cv\.pdf)\b/gi, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
  }

  function formatRichMarkdown(text) {
    const parts = text.split(/```(\w*)\n([\s\S]*?)```/g);
    let html = "";
    for (let i = 0; i < parts.length; i += 3) {
      const prose = parts[i] || "";
      const lines = escapeHTML(prose).split("\n");
      let inList = false;
      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line) {
          if (inList) { html += "</ul>"; inList = false; }
          continue;
        }
        if (/^[-*]\s+/.test(line)) {
          if (!inList) { html += "<ul>"; inList = true; }
          html += `<li>${inlineFormat(line.replace(/^[-*]\s+/, ""))}</li>`;
        } else if (line.startsWith("MATH:")) {
          if (inList) { html += "</ul>"; inList = false; }
          html += `<div class="ai-math-box">${inlineFormat(line.slice(5).trim())}</div>`;
        } else {
          if (inList) { html += "</ul>"; inList = false; }
          html += `<p>${inlineFormat(line)}</p>`;
        }
      }
      if (inList) html += "</ul>";

      if (i + 2 < parts.length) {
        const lang = escapeHTML(parts[i + 1] || "code");
        const code = escapeHTML(parts[i + 2].replace(/\n$/, ""));
        html += `<pre class="ai-code-wrap"><div class="ai-code-header"><span>${lang}</span><button type="button" class="ai-copy-btn">Copy</button></div><code>${code}</code></pre>`;
      }
    }
    return html;
  }

  function trySafeMathEval(query) {
    const cleaned = query
      .toLowerCase()
      .replace(/^(what is|calculate|compute|solve|eval|evaluate)\s+/i, "")
      .replace(/[?=,]/g, "")
      .replace(/\btimes\b|\bmultiplied by\b/g, "*")
      .replace(/\bdivided by\b/g, "/")
      .replace(/\bplus\b/g, "+")
      .replace(/\bminus\b/g, "-")
      .replace(/\^/g, "**")
      .trim();

    if (!/[0-9]/.test(cleaned) || !/[+\-*/()^]|\b(sqrt|sin|cos|tan|log|ln|abs|exp)\b/.test(cleaned)) {
      return null;
    }

    const safeExpr = cleaned
      .replace(/\bsqrt\(/g, "Math.sqrt(")
      .replace(/\bsin\(/g, "Math.sin(")
      .replace(/\bcos\(/g, "Math.cos(")
      .replace(/\btan\(/g, "Math.tan(")
      .replace(/\blog10\(/g, "Math.log10(")
      .replace(/\blog\(/g, "Math.log10(")
      .replace(/\bln\(/g, "Math.log(")
      .replace(/\babs\(/g, "Math.abs(")
      .replace(/\bexp\(/g, "Math.exp(")
      .replace(/\bpi\b/g, "Math.PI")
      .replace(/\be\b/g, "Math.E");

    if (!/^[0-9+\-*/().\sMathsqrtincostalgbePIE10]+$/.test(safeExpr)) return null;

    try {
      const result = Function(`"use strict"; return (${safeExpr});`)();
      if (typeof result === "number" && Number.isFinite(result)) {
        const formatted = Number.isInteger(result) ? result : Number(result.toPrecision(8));
        return {
          text: `MATH: ${cleaned} = **${formatted}**`,
          followups: ["Show Python code to plot a transit light curve", "What is your PhD thesis about?"]
        };
      }
    } catch (_) {
      return null;
    }
    return null;
  }

  async function queryWikipedia(query) {
    const cleaned = query
      .replace(/^(can you |please )?(tell me |explain |define |what is|who is|what are)\s+/i, "")
      .replace(/^(a |an |the )/i, "")
      .replace(/[?!.]+$/g, "")
      .trim();
    if (cleaned.length < 2) return null;

    try {
      const searchRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleaned)}&srlimit=2&format=json&origin=*`);
      if (!searchRes.ok) return null;
      const searchData = await searchRes.json();
      const hits = searchData?.query?.search || [];
      if (!hits.length) return null;

      const summaryRes = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(hits[0].title)}`);
      if (!summaryRes.ok) return null;
      const summary = await summaryRes.json();
      if (!summary.extract) return null;

      const link = summary.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(hits[0].title)}`;
      return {
        text: `**${summary.title}**\n\n${summary.extract}\n\n[Read more on Wikipedia](${link})`,
        followups: DEFAULT_FOLLOWUPS.slice(0, 2)
      };
    } catch (_) {
      return null;
    }
  }

  async function callLiveGemini(apiHistory) {
    if (!GEMINI_PROXY_URL && !RUNTIME_GEMINI_API_KEY) return null;
    const endpoint = GEMINI_PROXY_URL || `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${RUNTIME_GEMINI_API_KEY}`;
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: apiHistory,
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] }
        }),
        signal: controller.signal
      });
      clearTimeout(t);
      if (!res.ok) return null;
      const data = await res.json();
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || data?.reply || null;
    } catch (_) {
      clearTimeout(t);
      return null;
    }
  }

  function mountChatbot() {
    if (document.getElementById("ai-fab")) return;

    const fab = document.createElement("button");
    fab.type = "button";
    fab.id = "ai-fab";
    fab.className = "ai-fab";
    fab.setAttribute("aria-label", "Toggle AI Assistant");
    fab.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><path d="M12 7v4"></path><path d="M10 9h4"></path></svg><span>Ask AI</span>';

    const drawer = document.createElement("aside");
    drawer.id = "ai-drawer";
    drawer.className = "ai-drawer";
    drawer.setAttribute("aria-label", "Ask Manjunath's AI");
    drawer.innerHTML = `
      <div class="ai-chat-topbar">
        <div class="ai-status-group">
          <span class="ai-status-dot"></span>
          <div class="ai-status-meta">
            <span>Ask Manjunath's AI</span>
            <span class="ai-status-sub">Research · Code · Math · Q&amp;A</span>
          </div>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="ai-icon-btn" id="drawer-expand-btn" title="Expand / Compact" aria-label="Expand chat">⤢</button>
          <button type="button" class="ai-icon-btn" id="drawer-reset-btn" title="Reset conversation" aria-label="Reset conversation">↺</button>
          <button type="button" class="ai-icon-btn" id="drawer-close-btn" title="Close chat" aria-label="Close chat">✕</button>
        </div>
      </div>
      <div class="ai-messages" id="drawer-messages" aria-live="polite"></div>
      <form class="ai-input-bar" id="drawer-chat-form">
        <input type="text" class="ai-input" id="drawer-chat-input" placeholder="Ask about research, code, or math..." autocomplete="off" />
        <button type="submit" class="ai-send-btn" id="drawer-send-btn" aria-label="Send message">→</button>
      </form>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(drawer);

    const messagesEl = drawer.querySelector("#drawer-messages");
    const formEl = drawer.querySelector("#drawer-chat-form");
    const inputEl = drawer.querySelector("#drawer-chat-input");
    const sendBtn = drawer.querySelector("#drawer-send-btn");
    const expandBtn = drawer.querySelector("#drawer-expand-btn");
    const resetBtn = drawer.querySelector("#drawer-reset-btn");
    const closeBtn = drawer.querySelector("#drawer-close-btn");

    let messages = [];
    let isBusy = false;

    function render(showTyping) {
      messagesEl.innerHTML = "";
      messages.forEach((msg, idx) => {
        const bubble = document.createElement("div");
        bubble.className = `ai-msg ${msg.role}`;
        bubble.innerHTML = msg.role === "user" ? escapeHTML(msg.text) : formatRichMarkdown(msg.text);
        messagesEl.appendChild(bubble);

        if (msg.role === "model" && idx === messages.length - 1 && !showTyping && msg.followups?.length) {
          const wrap = document.createElement("div");
          wrap.className = "ai-followups";
          msg.followups.forEach((q) => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "ai-followup-chip";
            chip.textContent = q;
            chip.addEventListener("click", () => sendMessage(q));
            wrap.appendChild(chip);
          });
          messagesEl.appendChild(wrap);
        }
      });

      if (showTyping) {
        const t = document.createElement("div");
        t.className = "ai-typing";
        t.innerHTML = "<span></span><span></span><span></span>";
        messagesEl.appendChild(t);
      }

      messagesEl.querySelectorAll(".ai-copy-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const codeEl = btn.closest("pre")?.querySelector("code");
          if (!codeEl) return;
          navigator.clipboard?.writeText(codeEl.textContent || "");
          btn.textContent = "Copied!";
          setTimeout(() => { btn.textContent = "Copy"; }, 1400);
        });
      });

      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    async function sendMessage(raw) {
      const text = raw.trim();
      if (!text || isBusy) return;
      isBusy = true;
      sendBtn.disabled = true;
      inputEl.value = "";
      messages.push({ role: "user", text });
      render(true);

      const apiHistory = messages.slice(1).map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text }]
      }));

      let replyText = await callLiveGemini(apiHistory);
      let followups = DEFAULT_FOLLOWUPS.slice(0, 3);

      if (!replyText) {
        const mathRes = trySafeMathEval(text);
        if (mathRes) { replyText = mathRes.text; followups = mathRes.followups; }
      }

      if (!replyText) {
        const codeMatch = CODE_SNIPPETS.find((c) => c.match.test(text));
        if (codeMatch) { replyText = codeMatch.answer; followups = codeMatch.followups; }
      }

      if (!replyText) {
        const q = text.toLowerCase();
        let best = null, bestScore = 0;
        for (const topic of KNOWLEDGE_TOPICS) {
          let score = 0;
          for (const [kw, w] of topic.keywords) if (q.includes(kw)) score += w;
          if (score > bestScore) { bestScore = score; best = topic; }
        }
        if (best && bestScore >= 4) { replyText = best.answer; followups = best.followups; }
      }

      if (!replyText) {
        const wiki = await queryWikipedia(text);
        if (wiki) { replyText = wiki.text; followups = wiki.followups; }
      }

      if (!replyText) {
        replyText = "Ask me about Manjunath's **PhD thesis**, **HROS–TMT ADC**, **KELT-9 b**, try a math expression like `sqrt(144) + 2^5`, or ask for a **Python transit plot**!";
      }

      messages.push({ role: "model", text: replyText, followups });
      isBusy = false;
      sendBtn.disabled = false;
      render(false);
    }

    function resetChat() {
      messages = [{ role: "model", text: WELCOME_TEXT, followups: DEFAULT_FOLLOWUPS }];
      render(false);
    }

    function toggle(force) {
      const open = typeof force === "boolean" ? force : !drawer.classList.contains("open");
      drawer.classList.toggle("open", open);
      if (open) setTimeout(() => inputEl.focus(), 150);
    }

    formEl.addEventListener("submit", (e) => { e.preventDefault(); sendMessage(inputEl.value); });
    expandBtn.addEventListener("click", () => drawer.classList.toggle("expanded"));
    resetBtn.addEventListener("click", resetChat);
    fab.addEventListener("click", () => toggle());
    closeBtn.addEventListener("click", () => toggle(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) toggle(false);
    });

    resetChat();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountChatbot);
  } else {
    mountChatbot();
  }
})();

/* =========================================================
   UNIVERSAL APPROACHABLE AI ASSISTANT (ALL PAGES)
   Features:
   - File Attachments (Click, Drag & Drop, or Paste Images/Code/Text/CSV/PDF)
   - Auto-Resizing Multi-line Input (Enter to Send, Shift+Enter for Newline)
   - 3-Tier Engine: Live Gemini API/Proxy -> Local File/Math/Code/Profile -> Wikipedia
   - Self-Contained Adaptive Styles (Works in both White & Dark Themes)
========================================================= */
(function () {
  if (window.__manjunathAIMounted) return;
  window.__manjunathAIMounted = true;

  // Optional: set your Cloudflare Worker / backend proxy URL for live Gemini 2.5 Flash
  const GEMINI_PROXY_URL = "";
  const RUNTIME_GEMINI_API_KEY = "";

  const MAX_FILE_SIZE_MB = 5;
  const MAX_ATTACHMENTS = 3;

  const WELCOME_TEXT =
    "Hey there! 👋 I'm **Manjunath's AI Assistant**—think of me as your friendly guide to his research and a handy study companion.\n\nYou can ask about his **PhD thesis** (HROS–TMT ADC, KELT-9 b, ELT fiber positioning), **solve math**, request **Python/LaTeX code**, or even **attach a file or screenshot** using the 📎 button below!";

  const DEFAULT_FOLLOWUPS = [
    "Tell me about your PhD thesis",
    "Show Python code for a transit light curve",
    "Solve 2^10 + sqrt(625)",
    "How can I contact Manjunath?"
  ];

  const SYSTEM_INSTRUCTION = `You are a warm, approachable, and scientifically accurate AI assistant on Manjunath Bestha's personal academic website.
1. Represent Manjunath Bestha's academic profile accurately (Integrated M.Tech–PhD in Astronomical Instrumentation at IIA Bengaluru; PhD thesis submitted to University of Calcutta, awaiting defense 2026; B.Tech Mechanical Engineering; broadband ADC for HROS–TMT published in RASTI; exoplanet transmission spectroscopy of ultra-hot Jupiters like KELT-9 b using HCT HESP/HFOSC and Gemini South GHOST; MO-HRTS simulations; IAO Hanle systematics; ELT fiber positioning; Zemax, FreeCAD, OpenSCAD, CalculiX, Python, Astropy, DRAGONS, petitRADTRANS, PyEchelle; contact bestha95@gmail.com).
2. Be friendly, clear, and helpful. Write clean code in fenced markdown blocks, solve math step-by-step, and analyze any attached files or images thoughtfully.`;

  const KNOWLEDGE_TOPICS = [
    {
      keywords: [["hros", 5], ["tmt", 5], ["adc", 6], ["dispersion corrector", 6], ["rasti", 5], ["prism", 4]],
      answer:
        "Manjunath designed a **broadband Atmospheric Dispersion Corrector (ADC)** for **HROS–TMT** (0.31–1.0 µm, residual dispersion < 0.25 arcsec up to 60° zenith angle), modeled in `Zemax OpticStudio` and published in **RAS Techniques and Instruments (RASTI)**.\n\nYou can explore the details on research.html#adc-tmt.",
      followups: ["How do you study KELT-9 b?", "What is your ELT fiber positioning work?"]
    },
    {
      keywords: [["kelt", 6], ["exoplanet", 5], ["ultra-hot", 5], ["atmosphere", 4], ["fe ii", 5], ["mo-hrts", 5], ["transit", 3]],
      answer:
        "Manjunath studies transiting exoplanet atmospheres—particularly **KELT-9 b** (possible Fe II signature, SNR ~ 3)—using the 2 m **Himalayan Chandra Telescope (HCT: HESP & HFOSC)** and develops **MO-HRTS** simulations.\n\nCheck out research.html#kelt9b-feii for more.",
      followups: ["Tell me about observational systematics", "Show Python code for a transit light curve"]
    },
    {
      keywords: [["systematic", 6], ["flexure", 5], ["hanle", 5], ["refraction", 4], ["mots", 5]],
      answer:
        "Manjunath characterizes **elevation-dependent flexure**, **atmospheric dispersion** (validated to ~20 mas at IAO Hanle), and field distortions affecting ground-based transmission spectroscopy.\n\nSee research.html#mots-systematics.",
      followups: ["How do you study KELT-9 b?", "Tell me about your PhD thesis"]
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
        "Here's Manjunath's **Technical Stack**:\n- **Optical & Mechanical:** `Zemax OpticStudio`, `FreeCAD`, `OpenSCAD`, `CalculiX`\n- **Python & Astronomy:** `Astropy`, `Astroplan`, `ccdproc`, `NumPy`, `SciPy`, `Matplotlib`, `h5py`, Gemini `DRAGONS`, `petitRADTRANS`, `PyEchelle`\n- **Typesetting:** `LaTeX`, `TikZ`",
      followups: ["Tell me about your PhD thesis", "How can I contact Manjunath?"]
    },
    {
      keywords: [["paper", 5], ["publication", 6], ["journal", 5], ["conference", 5], ["proceeding", 5], ["spie", 5]],
      answer:
        "Manjunath has peer-reviewed journal papers in **RASTI** and **A&A Letters**, multiple **Proc. SPIE** proceedings, and manuscripts in preparation.\n\nBrowse the full list on publications.html.",
      followups: ["Tell me about your PhD thesis", "How can I contact Manjunath?"]
    },
    {
      keywords: [["contact", 6], ["email", 6], ["cv", 6], ["postdoc", 6], ["collaborat", 5]],
      answer:
        "Manjunath is always happy to chat about **postdoctoral fellowships** and **research collaborations**!\n- **Email:** bestha95@gmail.com\n- **Contact Page:** contact.html\n- **CV:** cv/cv.pdf",
      followups: ["Tell me about your PhD thesis", "What are your publications?"]
    },
    {
      keywords: [["phd", 5], ["thesis", 6], ["background", 4], ["iia", 5], ["calcutta", 5], ["who is", 5]],
      answer:
        "Manjunath Bestha completed the **Integrated M.Tech–PhD** in Astronomical Instrumentation at **IIA Bengaluru** and submitted his PhD thesis to the **University of Calcutta** (awaiting defense, 2026). His work bridges **HROS–TMT ADC optics**, **KELT-9 b spectroscopy**, **Hanle systematics**, and **ELT fiber positioning**.",
      followups: ["Tell me about the HROS-TMT ADC", "How do you study KELT-9 b?"]
    }
  ];

  const CODE_SNIPPETS = [
    {
      match: /(transit|light\s*curve|exoplanet).*(code|python|plot)|(code|python|plot).*(transit|light\s*curve)/i,
      answer:
        "Here's a clean Python snippet to plot a synthetic exoplanet transit light curve:\n\n```python\nimport numpy as np\nimport matplotlib.pyplot as plt\n\nphase = np.linspace(-0.05, 0.05, 400)\nflux = np.ones_like(phase)\nin_transit = np.abs(phase) < 0.015\nflux[in_transit] -= 0.012  # 1.2% transit depth\n\nplt.figure(figsize=(7, 4))\nplt.plot(phase, flux, lw=2)\nplt.xlabel('Orbital Phase')\nplt.ylabel('Relative Flux')\nplt.title('Synthetic Exoplanet Transit Light Curve')\nplt.grid(alpha=0.3)\nplt.show()\n```",
      followups: ["Solve 2^10 + sqrt(625)", "How do you study KELT-9 b?"]
    },
    {
      match: /(fits|astropy).*(code|python|open|read)|(code|python).*(fits|astropy)/i,
      answer:
        "Here's how to open a FITS spectrum or image using `astropy.io.fits`:\n\n```python\nfrom astropy.io import fits\n\nwith fits.open('spectrum.fits') as hdul:\n    hdul.info()\n    data = hdul[0].data\n    header = hdul[0].header\nprint('Shape:', data.shape)\n```",
      followups: ["Show Python code for a transit light curve", "What technical tools do you use?"]
    }
  ];

  function injectEnhancedStyles() {
    if (document.getElementById("ai-chat-enhanced-styles")) return;
    const style = document.createElement("style");
    style.id = "ai-chat-enhanced-styles";
    style.textContent = `
      /* Approachable FAB & Drag-and-Drop Overlay */
      .ai-drawer.drag-over {
        border-color: var(--accent, #1d4ed8) !important;
        box-shadow: 0 0 0 3px var(--accent-soft, rgba(29, 78, 216, 0.18)), 0 24px 60px rgba(15, 23, 42, 0.25) !important;
      }
      .ai-drop-banner {
        display: none;
        position: absolute;
        inset: 0;
        z-index: 20;
        background: var(--bg-card, #ffffff);
        opacity: 0.96;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border: 2px dashed var(--accent, #1d4ed8);
        border-radius: inherit;
        color: var(--heading, #0f172a);
        font-family: 'Space Grotesk', sans-serif;
        font-size: 1rem;
        font-weight: 600;
        pointer-events: none;
      }
      .ai-drawer.drag-over .ai-drop-banner {
        display: flex;
      }

      /* Attachment Preview Strip above Input */
      .ai-attach-preview {
        display: none;
        flex-wrap: wrap;
        gap: 8px;
        padding: 8px 14px 4px;
        background: var(--bg-card, #ffffff);
        border-top: 1px solid var(--border, #e2e8f0);
      }
      .ai-attach-preview.has-files {
        display: flex;
      }
      .ai-attach-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: 200px;
        padding: 4px 8px;
        border-radius: 8px;
        background: var(--bg-soft, #f8fafc);
        border: 1px solid var(--border-hover, #94a3b8);
        font-size: 0.75rem;
        color: var(--heading, #0f172a);
      }
      .ai-attach-chip img {
        width: 24px;
        height: 24px;
        object-fit: cover;
        border-radius: 4px;
        flex-shrink: 0;
      }
      .ai-attach-name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ai-attach-remove {
        border: none;
        background: transparent;
        color: var(--text-muted, #64748b);
        cursor: pointer;
        font-size: 0.85rem;
        padding: 0 2px;
        line-height: 1;
      }
      .ai-attach-remove:hover {
        color: #ef4444;
      }

      /* User Message Attachment Cards */
      .ai-msg-attachments {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 6px;
      }
      .ai-msg-thumb {
        max-width: 140px;
        max-height: 100px;
        border-radius: 8px;
        object-fit: cover;
        border: 1px solid rgba(255, 255, 255, 0.25);
      }
      .ai-msg-file-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 9px;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.16);
        font-size: 0.74rem;
      }

      /* Enhanced Input Bar with Attach Button & Auto-Resize Textarea */
      .ai-input-bar {
        align-items: flex-end !important;
        gap: 8px !important;
      }
      .ai-attach-btn {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 1px solid var(--border-hover, #94a3b8);
        background: var(--bg-soft, #f8fafc);
        color: var(--text, #334155);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
        transition: var(--transition, all 0.2s ease);
      }
      .ai-attach-btn:hover {
        background: var(--accent-soft, #eff6ff);
        color: var(--accent, #1d4ed8);
        border-color: var(--accent, #1d4ed8);
      }
      textarea.ai-input {
        resize: none;
        min-height: 38px;
        max-height: 110px;
        line-height: 1.45;
        border-radius: 18px !important;
        padding: 8px 14px !important;
        overflow-y: auto;
      }

      /* Message Footer (Copy Button) */
      .ai-msg-footer {
        display: flex;
        justify-content: flex-end;
        margin-top: 6px;
      }
      .ai-msg-copy {
        border: none;
        background: transparent;
        color: var(--text-muted, #64748b);
        font-size: 0.7rem;
        cursor: pointer;
        padding: 2px 6px;
        border-radius: 4px;
      }
      .ai-msg-copy:hover {
        background: var(--border, #e2e8f0);
        color: var(--heading, #0f172a);
      }
    `;
    document.head.appendChild(style);
  }

  function escapeHTML(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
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
          followups: ["Show Python code for a transit light curve", "Tell me about your PhD thesis"]
        };
      }
    } catch (_) {
      return null;
    }
    return null;
  }

  function analyzeAttachmentsLocally(files, userPrompt) {
    const summaries = files.map((f) => {
      if (f.isImage) {
        return `- 🖼️ **${f.name}** (${formatBytes(f.size)}) — Image attached and ready.`;
      }
      if (f.textContent !== null) {
        const lines = f.textContent.split(/\r?\n/);
        const words = f.textContent.trim() ? f.textContent.trim().split(/\s+/).length : 0;
        const preview = lines.slice(0, 4).join("\n").slice(0, 220);
        const ext = (f.name.split(".").pop() || "txt").toLowerCase();
        return `- 📄 **${f.name}** (${formatBytes(f.size)}, ${lines.length} lines, ~${words} words)\n\`\`\`${ext}\n${preview}${f.textContent.length > 220 ? "\n..." : ""}\n\`\`\``;
      }
      return `- 📎 **${f.name}** (${formatBytes(f.size)}) — Attached.`;
    });

    const note = !GEMINI_PROXY_URL && !RUNTIME_GEMINI_API_KEY
      ? "\n\n*Tip: Connect a `GEMINI_PROXY_URL` in `ai-chat.js` to unlock deep AI vision & full-document analysis on uploaded files.*"
      : "";

    return {
      text: `Got your file${files.length > 1 ? "s" : ""}! Here's a quick look at what you attached:\n\n${summaries.join("\n")}${userPrompt ? `\n\nYou asked: *"${userPrompt}"*` : ""}${note}`,
      followups: ["Tell me about your PhD thesis", "Show Python code for a transit light curve"]
    };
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
    const t = setTimeout(() => controller.abort(), 12000);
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

  function readFileItem(file) {
    return new Promise((resolve) => {
      const isImage = file.type.startsWith("image/");
      const isTextLike =
        file.type.startsWith("text/") ||
        /\.(py|js|ts|html|css|json|csv|md|tex|txt|yml|yaml|xml|dat)$/i.test(file.name);

      const reader = new FileReader();
      if (isImage || file.type === "application/pdf") {
        reader.onload = () => {
          const dataUrl = String(reader.result || "");
          const base64 = dataUrl.includes(",") ? dataUrl.split(",")[1] : "";
          resolve({
            name: file.name,
            size: file.size,
            mimeType: file.type || "application/octet-stream",
            isImage,
            dataUrl: isImage ? dataUrl : null,
            base64,
            textContent: null
          });
        };
        reader.readAsDataURL(file);
      } else if (isTextLike) {
        reader.onload = () => {
          resolve({
            name: file.name,
            size: file.size,
            mimeType: file.type || "text/plain",
            isImage: false,
            dataUrl: null,
            base64: null,
            textContent: String(reader.result || "").slice(0, 12000)
          });
        };
        reader.readAsText(file);
      } else {
        resolve({
          name: file.name,
          size: file.size,
          mimeType: file.type || "application/octet-stream",
          isImage: false,
          dataUrl: null,
          base64: null,
          textContent: null
        });
      }
    });
  }

  function mountChatbot() {
    if (document.getElementById("ai-fab")) return;
    injectEnhancedStyles();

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
      <div class="ai-drop-banner">
        <span>📎 Drop files or screenshots here</span>
      </div>
      <div class="ai-chat-topbar">
        <div class="ai-status-group">
          <span class="ai-status-dot"></span>
          <div class="ai-status-meta">
            <span>Ask Manjunath's AI</span>
            <span class="ai-status-sub">Friendly Guide · Files · Code · Math</span>
          </div>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="ai-icon-btn" id="drawer-expand-btn" title="Expand / Compact" aria-label="Expand chat">⤢</button>
          <button type="button" class="ai-icon-btn" id="drawer-reset-btn" title="New chat" aria-label="Reset conversation">↺</button>
          <button type="button" class="ai-icon-btn" id="drawer-close-btn" title="Close chat" aria-label="Close chat">✕</button>
        </div>
      </div>
      <div class="ai-messages" id="drawer-messages" aria-live="polite"></div>
      <div class="ai-attach-preview" id="drawer-attach-preview"></div>
      <form class="ai-input-bar" id="drawer-chat-form">
        <input type="file" id="drawer-file-input" multiple accept="image/*,.pdf,.txt,.md,.py,.js,.ts,.csv,.json,.tex,.html,.css" style="display:none;" />
        <button type="button" class="ai-attach-btn" id="drawer-attach-btn" title="Attach files or images" aria-label="Attach files">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg>
        </button>
        <textarea class="ai-input" id="drawer-chat-input" rows="1" placeholder="Ask anything, paste code, or drop a file..."></textarea>
        <button type="submit" class="ai-send-btn" id="drawer-send-btn" aria-label="Send message">→</button>
      </form>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(drawer);

    const messagesEl = drawer.querySelector("#drawer-messages");
    const previewEl = drawer.querySelector("#drawer-attach-preview");
    const fileInput = drawer.querySelector("#drawer-file-input");
    const attachBtn = drawer.querySelector("#drawer-attach-btn");
    const formEl = drawer.querySelector("#drawer-chat-form");
    const inputEl = drawer.querySelector("#drawer-chat-input");
    const sendBtn = drawer.querySelector("#drawer-send-btn");
    const expandBtn = drawer.querySelector("#drawer-expand-btn");
    const resetBtn = drawer.querySelector("#drawer-reset-btn");
    const closeBtn = drawer.querySelector("#drawer-close-btn");

    let messages = [];
    let pendingFiles = [];
    let isBusy = false;

    function autoResizeInput() {
      inputEl.style.height = "auto";
      inputEl.style.height = `${Math.min(inputEl.scrollHeight, 110)}px`;
    }

    function renderAttachPreview() {
      previewEl.innerHTML = "";
      previewEl.classList.toggle("has-files", pendingFiles.length > 0);
      pendingFiles.forEach((f, idx) => {
        const chip = document.createElement("div");
        chip.className = "ai-attach-chip";
        chip.innerHTML = `
          ${f.isImage && f.dataUrl ? `<img src="${f.dataUrl}" alt="" />` : `<span>📄</span>`}
          <span class="ai-attach-name" title="${escapeHTML(f.name)}">${escapeHTML(f.name)}</span>
          <button type="button" class="ai-attach-remove" aria-label="Remove file">×</button>
        `;
        chip.querySelector(".ai-attach-remove").addEventListener("click", () => {
          pendingFiles.splice(idx, 1);
          renderAttachPreview();
        });
        previewEl.appendChild(chip);
      });
    }

    async function addFiles(fileList) {
      const incoming = Array.from(fileList || []);
      for (const file of incoming) {
        if (pendingFiles.length >= MAX_ATTACHMENTS) break;
        if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) continue;
        const parsed = await readFileItem(file);
        pendingFiles.push(parsed);
      }
      renderAttachPreview();
    }

    function render(showTyping) {
      messagesEl.innerHTML = "";
      messages.forEach((msg, idx) => {
        const bubble = document.createElement("div");
        bubble.className = `ai-msg ${msg.role}`;

        if (msg.role === "user") {
          let inner = "";
          if (msg.attachments?.length) {
            inner += `<div class="ai-msg-attachments">${msg.attachments
              .map((a) =>
                a.isImage && a.dataUrl
                  ? `<img class="ai-msg-thumb" src="${a.dataUrl}" alt="${escapeHTML(a.name)}" />`
                  : `<span class="ai-msg-file-pill">📎 ${escapeHTML(a.name)}</span>`
              )
              .join("")}</div>`;
          }
          if (msg.text) inner += `<div>${escapeHTML(msg.text).replace(/\n/g, "<br>")}</div>`;
          bubble.innerHTML = inner;
        } else {
          bubble.innerHTML = formatRichMarkdown(msg.text);
          if (idx > 0) {
            const footer = document.createElement("div");
            footer.className = "ai-msg-footer";
            const copyMsgBtn = document.createElement("button");
            copyMsgBtn.type = "button";
            copyMsgBtn.className = "ai-msg-copy";
            copyMsgBtn.textContent = "Copy";
            copyMsgBtn.addEventListener("click", () => {
              navigator.clipboard?.writeText(msg.text);
              copyMsgBtn.textContent = "Copied!";
              setTimeout(() => { copyMsgBtn.textContent = "Copy"; }, 1400);
            });
            footer.appendChild(copyMsgBtn);
            bubble.appendChild(footer);
          }
        }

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
      if ((!text && pendingFiles.length === 0) || isBusy) return;

      isBusy = true;
      sendBtn.disabled = true;
      inputEl.value = "";
      autoResizeInput();

      const attachedNow = [...pendingFiles];
      pendingFiles = [];
      renderAttachPreview();

      messages.push({ role: "user", text, attachments: attachedNow });
      render(true);

      const apiHistory = messages.slice(1).map((m) => {
        const parts = [];
        if (m.text) parts.push({ text: m.text });
        if (m.attachments?.length) {
          m.attachments.forEach((a) => {
            if (a.base64) {
              parts.push({ inlineData: { mimeType: a.mimeType, data: a.base64 } });
            } else if (a.textContent !== null) {
              parts.push({ text: `[Attached file: ${a.name}]\n${a.textContent}` });
            }
          });
        }
        return { role: m.role === "user" ? "user" : "model", parts };
      });

      let replyText = await callLiveGemini(apiHistory);
      let followups = DEFAULT_FOLLOWUPS.slice(0, 3);

      if (!replyText && attachedNow.length > 0) {
        const localFileRes = analyzeAttachmentsLocally(attachedNow, text);
        replyText = localFileRes.text;
        followups = localFileRes.followups;
      }

      if (!replyText && /^(hi|hello|hey|good morning|good evening)\b/i.test(text) && text.length < 28) {
        replyText = "Hey! 👋 Good to see you here. Ask me anything about Manjunath's research, drop a file, or try a quick math or Python question!";
      }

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
        replyText = "I'd love to help with that! Try asking about Manjunath's **PhD thesis**, **HROS–TMT ADC**, **KELT-9 b**, a math expression like `sqrt(144) + 2^5`, or attach a file using 📎.";
      }

      messages.push({ role: "model", text: replyText, followups });
      isBusy = false;
      sendBtn.disabled = false;
      render(false);
    }

    function resetChat() {
      pendingFiles = [];
      renderAttachPreview();
      messages = [{ role: "model", text: WELCOME_TEXT, followups: DEFAULT_FOLLOWUPS }];
      render(false);
    }

    function toggle(force) {
      const open = typeof force === "boolean" ? force : !drawer.classList.contains("open");
      drawer.classList.toggle("open", open);
      if (open) setTimeout(() => inputEl.focus(), 150);
    }

    // Input & Keyboard UX
    inputEl.addEventListener("input", autoResizeInput);
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage(inputEl.value);
      }
    });

    // Clipboard Image Paste
    inputEl.addEventListener("paste", (e) => {
      const items = e.clipboardData?.files;
      if (items && items.length > 0) addFiles(items);
    });

    // File Picker Button
    attachBtn.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", () => {
      if (fileInput.files?.length) addFiles(fileInput.files);
      fileInput.value = "";
    });

    // Drag & Drop onto Drawer
    drawer.addEventListener("dragover", (e) => {
      e.preventDefault();
      drawer.classList.add("drag-over");
    });
    drawer.addEventListener("dragleave", (e) => {
      if (!drawer.contains(e.relatedTarget)) drawer.classList.remove("drag-over");
    });
    drawer.addEventListener("drop", (e) => {
      e.preventDefault();
      drawer.classList.remove("drag-over");
      if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
    });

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

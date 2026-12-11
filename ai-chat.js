/* =========================================================
   UNIVERSAL FREE AI ASSISTANT (ALL PAGES — ZERO API KEY / ZERO SETUP)
   - Free Live AI via Pollinations.ai (CORS-enabled, no key or ID needed)
   - Full File Attachments: PDFs (auto-extracted via PDF.js), Images (Vision),
     Code/Text/CSV/LaTeX files via Click 📎, Drag & Drop, or Clipboard Paste
   - Smart Fallbacks: Scientific Math Evaluator, Academic Profile, Wikipedia
========================================================= */
(function () {
  if (window.__manjunathAIMounted) return;
  window.__manjunathAIMounted = true;

  const POLLINATIONS_OPENAI_URL = "https://text.pollinations.ai/openai";
  const POLLINATIONS_GET_URL = "https://text.pollinations.ai/";
  const PDFJS_CDN = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
  const PDFJS_WORKER_CDN = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

  const MAX_FILE_SIZE_MB = 8;
  const MAX_ATTACHMENTS = 3;

  const WELCOME_TEXT =
    "Hey there! 👋 I'm **Manjunath's AI Assistant**—ready to help with his **PhD research**, **coding**, **math**, or **reviewing your files**.\n\nClick the **📎 paperclip** below (or drag & drop / paste) to attach PDFs, code, or screenshots, or just ask me anything!";

  const DEFAULT_FOLLOWUPS = [
    "Tell me about Manjunath's PhD thesis",
    "Write Python code to plot a transit light curve",
    "Solve 2^10 + sqrt(625)",
    "How can I contact Manjunath?"
  ];

  const SYSTEM_INSTRUCTION = `You are a warm, approachable, and scientifically accurate AI assistant on Manjunath Bestha's personal academic website.
1. About Manjunath Bestha: Integrated M.Tech-PhD in Astronomical Instrumentation at the Indian Institute of Astrophysics (IIA), Bengaluru; PhD thesis submitted to the University of Calcutta (awaiting defense, 2026); B.Tech in Mechanical Engineering; broadband Atmospheric Dispersion Corrector (ADC) for HROS-TMT published in RAS Techniques and Instruments (RASTI); ground-based exoplanet transmission spectroscopy of ultra-hot Jupiters (KELT-9 b Fe II, WASP-33 b, WASP-12 b) with HCT (HESP & HFOSC) at IAO Hanle; MO-HRTS simulations; atmospheric dispersion and flexure systematics at Hanle; multi-functional ELT fiber positioning concept; Zemax OpticStudio, FreeCAD, OpenSCAD, CalculiX, Python, Astropy, DRAGONS, petitRADTRANS, PyEchelle, LaTeX/TikZ. Contact: bestha95@gmail.com.
2. Answer ANY question helpfully—including coding (use fenced markdown code blocks with language tags), step-by-step math, general science/astronomy, and thoughtful reviews/ratings of any attached PDFs, documents, code, or images.`;

  const KNOWLEDGE_TOPICS = [
    {
      keywords: [["hros", 5], ["tmt", 5], ["adc", 6], ["dispersion corrector", 6], ["rasti", 5]],
      answer:
        "Manjunath designed a **broadband Atmospheric Dispersion Corrector (ADC)** for **HROS–TMT** (0.31–1.0 µm, residual dispersion < 0.25 arcsec up to 60° zenith angle), modeled in `Zemax OpticStudio` and published in **RAS Techniques and Instruments (RASTI)**.\n\nSee research.html#adc-tmt.",
      followups: ["How do you study KELT-9 b?", "What is your ELT fiber positioning work?"]
    },
    {
      keywords: [["kelt", 6], ["exoplanet", 5], ["ultra-hot", 5], ["fe ii", 5], ["mo-hrts", 5]],
      answer:
        "Manjunath studies transiting exoplanet atmospheres—particularly **KELT-9 b** (possible Fe II signature, SNR ~ 3)—using the 2 m **Himalayan Chandra Telescope (HCT: HESP & HFOSC)** and develops **MO-HRTS** simulations.\n\nSee research.html#kelt9b-feii.",
      followups: ["Tell me about observational systematics", "Write Python code to plot a transit light curve"]
    },
    {
      keywords: [["systematic", 6], ["flexure", 5], ["hanle", 5], ["refraction", 4], ["mots", 5]],
      answer:
        "Manjunath characterizes **elevation-dependent flexure**, **atmospheric dispersion** (validated to ~20 mas at IAO Hanle), and field distortions affecting ground-based transmission spectroscopy.\n\nSee research.html#mots-systematics.",
      followups: ["How do you study KELT-9 b?", "Tell me about Manjunath's PhD thesis"]
    },
    {
      keywords: [["elt", 5], ["fiber", 5], ["positioning", 5], ["freecad", 5], ["calculix", 5]],
      answer:
        "Manjunath developed a **multi-functional fiber positioning concept for ELTs** (target allocation, collision avoidance, corrective optics) alongside optomechanical CAD & FEA in `FreeCAD`, `OpenSCAD`, and `CalculiX`.\n\nSee research.html#elt-fiber.",
      followups: ["What technical tools does Manjunath use?", "Tell me about the HROS-TMT ADC"]
    },
    {
      keywords: [["contact", 6], ["email", 6], ["cv", 6], ["postdoc", 6], ["collaborat", 5]],
      answer:
        "Manjunath is open to **postdoctoral fellowships** and **research collaborations**!\n- **Email:** bestha95@gmail.com\n- **Contact Page:** contact.html\n- **CV:** cv/cv.pdf",
      followups: ["Tell me about Manjunath's PhD thesis", "What are Manjunath's publications?"]
    },
    {
      keywords: [["phd", 5], ["thesis", 6], ["iia", 5], ["calcutta", 5], ["who is manjunath", 6]],
      answer:
        "Manjunath Bestha completed the **Integrated M.Tech–PhD** in Astronomical Instrumentation at **IIA Bengaluru** and submitted his PhD thesis to the **University of Calcutta** (awaiting defense, 2026). His work bridges **HROS–TMT ADC optics**, **KELT-9 b spectroscopy**, **Hanle systematics**, and **ELT fiber positioning**.",
      followups: ["Tell me about the HROS-TMT ADC", "How do you study KELT-9 b?"]
    }
  ];

  function injectEnhancedStyles() {
    if (document.getElementById("ai-chat-enhanced-styles")) return;
    const style = document.createElement("style");
    style.id = "ai-chat-enhanced-styles";
    style.textContent = `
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
        max-width: 220px;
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
        border: none !important;
        background: transparent !important;
        color: var(--text-muted, #64748b) !important;
        cursor: pointer;
        font-size: 0.9rem !important;
        padding: 0 3px !important;
        line-height: 1 !important;
        letter-spacing: 0 !important;
      }
      .ai-attach-remove:hover {
        color: #ef4444 !important;
        transform: none !important;
      }

      /* User Message Attachment Cards */
      .ai-msg-attachments {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 6px;
      }
      .ai-msg-thumb {
        max-width: 150px;
        max-height: 110px;
        border-radius: 8px;
        object-fit: cover;
        border: 1px solid rgba(148, 163, 184, 0.35);
      }
      .ai-msg-file-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 9px;
        border-radius: 6px;
        background: rgba(148, 163, 184, 0.22);
        font-size: 0.74rem;
      }

      /* Input Bar & Fixed Paperclip Button (Overrides style.css form button padding!) */
      form.ai-input-bar {
        display: flex !important;
        align-items: flex-end !important;
        gap: 8px !important;
        padding: 10px 12px !important;
        margin: 0 !important;
      }
      form.ai-input-bar button.ai-attach-btn {
        width: 38px !important;
        height: 38px !important;
        min-width: 38px !important;
        padding: 0 !important;
        margin: 0 !important;
        border-radius: 50% !important;
        border: 1px solid var(--border-hover, #94a3b8) !important;
        background: var(--bg-soft, #f8fafc) !important;
        color: var(--heading, #0f172a) !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        letter-spacing: 0 !important;
        text-transform: none !important;
        box-shadow: none !important;
        cursor: pointer;
        flex-shrink: 0 !important;
        transition: all 0.2s ease !important;
      }
      form.ai-input-bar button.ai-attach-btn:hover {
        background: var(--accent-soft, #eff6ff) !important;
        color: var(--accent, #1d4ed8) !important;
        border-color: var(--accent, #1d4ed8) !important;
        transform: none !important;
      }
      form.ai-input-bar button.ai-attach-btn svg {
        width: 18px !important;
        height: 18px !important;
        display: block !important;
        flex-shrink: 0 !important;
        stroke: currentColor !important;
      }
      form.ai-input-bar button.ai-send-btn {
        width: 38px !important;
        height: 38px !important;
        min-width: 38px !important;
        padding: 0 !important;
        margin: 0 !important;
        border-radius: 50% !important;
        letter-spacing: 0 !important;
        text-transform: none !important;
        flex-shrink: 0 !important;
      }
      form.ai-input-bar textarea.ai-input {
        flex: 1 !important;
        resize: none !important;
        min-height: 38px !important;
        max-height: 110px !important;
        line-height: 1.45 !important;
        border-radius: 18px !important;
        padding: 8px 14px !important;
        margin: 0 !important;
        overflow-y: auto !important;
      }

      /* Message Footer (Copy Button) */
      .ai-msg-footer {
        display: flex;
        justify-content: flex-end;
        margin-top: 6px;
      }
      .ai-msg-copy {
        border: none !important;
        background: transparent !important;
        color: var(--text-muted, #64748b) !important;
        font-size: 0.72rem !important;
        cursor: pointer;
        padding: 2px 6px !important;
        border-radius: 4px !important;
        text-transform: none !important;
        letter-spacing: 0 !important;
      }
      .ai-msg-copy:hover {
        background: var(--border, #e2e8f0) !important;
        color: var(--heading, #0f172a) !important;
        transform: none !important;
      }
    `;
    document.head.appendChild(style);
  }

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
        if (/^#{1,3}\s+/.test(line)) {
          if (inList) { html += "</ul>"; inList = false; }
          html += `<p><strong>${inlineFormat(line.replace(/^#{1,3}\s+/, ""))}</strong></p>`;
        } else if (/^[-*•]\s+/.test(line)) {
          if (!inList) { html += "<ul>"; inList = true; }
          html += `<li>${inlineFormat(line.replace(/^[-*•]\s+/, ""))}</li>`;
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

  /* Dynamically load PDF.js only when a user attaches a PDF */
  let pdfJsPromise = null;
  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (pdfJsPromise) return pdfJsPromise;
    pdfJsPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = PDFJS_CDN;
      s.onload = () => {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_CDN;
          resolve(window.pdfjsLib);
        } else {
          reject(new Error("pdfjsLib unavailable"));
        }
      };
      s.onerror = () => reject(new Error("Failed to load PDF.js"));
      document.head.appendChild(s);
    });
    return pdfJsPromise;
  }

  async function extractPdfText(arrayBuffer) {
    try {
      const pdfjsLib = await loadPdfJs();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const maxPages = Math.min(pdf.numPages, 12);
      let fullText = "";
      for (let p = 1; p <= maxPages; p++) {
        const page = await pdf.getPage(p);
        const content = await page.getTextContent();
        const pageText = content.items.map((it) => it.str).join(" ");
        fullText += `\n--- Page ${p} ---\n${pageText}`;
        if (fullText.length > 14000) break;
      }
      return fullText.trim().slice(0, 14000);
    } catch (_) {
      return null;
    }
  }

  function readFileItem(file) {
    return new Promise((resolve) => {
      const isImage = file.type.startsWith("image/");
      const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
      const isTextLike =
        file.type.startsWith("text/") ||
        /\.(py|js|ts|html|css|json|csv|md|tex|txt|yml|yaml|xml|dat)$/i.test(file.name);

      const reader = new FileReader();
      if (isPdf) {
        reader.onload = async () => {
          const text = await extractPdfText(reader.result);
          resolve({
            name: file.name,
            size: file.size,
            mimeType: "application/pdf",
            isImage: false,
            dataUrl: null,
            textContent: text
          });
        };
        reader.readAsArrayBuffer(file);
      } else if (isImage) {
        reader.onload = () => {
          resolve({
            name: file.name,
            size: file.size,
            mimeType: file.type || "image/png",
            isImage: true,
            dataUrl: String(reader.result || ""),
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
            textContent: String(reader.result || "").slice(0, 14000)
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
          textContent: null
        });
      }
    });
  }

  /* Free, Zero-Key Live AI via Pollinations.ai (CORS-enabled) */
  async function callFreePollinationsAI(messagesHistory) {
    const openAiMessages = [{ role: "system", content: SYSTEM_INSTRUCTION }];

    messagesHistory.slice(-10).forEach((m) => {
      if (m.role === "model") {
        openAiMessages.push({ role: "assistant", content: m.text });
        return;
      }

      const hasImages = m.attachments?.some((a) => a.isImage && a.dataUrl);
      let combinedText = m.text || "";

      if (m.attachments?.length) {
        const textDocs = m.attachments
          .filter((a) => !a.isImage && a.textContent)
          .map((a) => `\n\n[Attached File: ${a.name}]\n${a.textContent}`);
        if (textDocs.length) combinedText += textDocs.join("");
      }

      if (hasImages) {
        const contentParts = [];
        if (combinedText.trim()) contentParts.push({ type: "text", text: combinedText.trim() });
        m.attachments
          .filter((a) => a.isImage && a.dataUrl)
          .forEach((img) => {
            contentParts.push({ type: "image_url", image_url: { url: img.dataUrl } });
          });
        openAiMessages.push({ role: "user", content: contentParts });
      } else {
        openAiMessages.push({ role: "user", content: combinedText.trim() || "Please review the attached file." });
      }
    });

    // Attempt 1: OpenAI-compatible POST endpoint (supports full history, PDFs, code, and images)
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 25000);
      const res = await fetch(POLLINATIONS_OPENAI_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "openai",
          messages: openAiMessages,
          temperature: 0.7
        }),
        signal: controller.signal
      });
      clearTimeout(timer);

      if (res.ok) {
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content;
        if (text && typeof text === "string" && text.trim()) return text.trim();
      }
    } catch (_) {}

    // Attempt 2: Public GET fallback for shorter text prompts
    try {
      const lastUser = openAiMessages[openAiMessages.length - 1];
      const promptStr = typeof lastUser?.content === "string" ? lastUser.content : "";
      if (promptStr && promptStr.length < 3200) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 18000);
        const fullPrompt = `${SYSTEM_INSTRUCTION}\n\nUser: ${promptStr}\nAssistant:`;
        const res = await fetch(`${POLLINATIONS_GET_URL}${encodeURIComponent(fullPrompt)}?model=openai`, {
          signal: controller.signal
        });
        clearTimeout(timer);
        if (res.ok) {
          const txt = await res.text();
          if (txt && txt.trim()) return txt.trim();
        }
      }
    } catch (_) {}

    return null;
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
        return `MATH: ${cleaned} = **${formatted}**`;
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
      return `**${summary.title}**\n\n${summary.extract}\n\n[Read more on Wikipedia](${link})`;
    } catch (_) {
      return null;
    }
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
        <span>📎 Drop PDFs, code, or screenshots here</span>
      </div>
      <div class="ai-chat-topbar">
        <div class="ai-status-group">
          <span class="ai-status-dot"></span>
          <div class="ai-status-meta">
            <span>Ask Manjunath's AI</span>
            <span class="ai-status-sub">Live AI · Files &amp; PDFs · Code · Math</span>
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
        <button type="button" class="ai-attach-btn" id="drawer-attach-btn" title="Attach PDF, code, or image" aria-label="Attach files">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
          </svg>
        </button>
        <textarea class="ai-input" id="drawer-chat-input" rows="1" placeholder="Ask anything, paste code, or attach a file..."></textarea>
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

      let replyText = null;
      let followups = DEFAULT_FOLLOWUPS.slice(0, 3);

      // 1. Instant local exact math for pure expressions (no network wait)
      if (attachedNow.length === 0) {
        const mathAns = trySafeMathEval(text);
        if (mathAns) replyText = mathAns;
      }

      // 2. Free Live AI (Pollinations.ai — handles PDFs, images, coding, math, Q&A with zero API key)
      if (!replyText) {
        replyText = await callFreePollinationsAI(messages.slice(1));
      }

      // 3. Offline Academic Profile Fallback
      if (!replyText && text) {
        const q = text.toLowerCase();
        let best = null, bestScore = 0;
        for (const topic of KNOWLEDGE_TOPICS) {
          let score = 0;
          for (const [kw, w] of topic.keywords) if (q.includes(kw)) score += w;
          if (score > bestScore) { bestScore = score; best = topic; }
        }
        if (best && bestScore >= 4) { replyText = best.answer; followups = best.followups; }
      }

      // 4. Wikipedia Fallback
      if (!replyText && text) {
        replyText = await queryWikipedia(text);
      }

      if (!replyText) {
        replyText =
          "The free AI service is momentarily busy—please try sending your message again in a few seconds! In the meantime, you can ask about Manjunath's **PhD thesis**, **HROS–TMT ADC**, or **KELT-9 b**.";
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

    inputEl.addEventListener("input", autoResizeInput);
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage(inputEl.value);
      }
    });

    inputEl.addEventListener("paste", (e) => {
      const items = e.clipboardData?.files;
      if (items && items.length > 0) addFiles(items);
    });

    attachBtn.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", () => {
      if (fileInput.files?.length) addFiles(fileInput.files);
      fileInput.value = "";
    });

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

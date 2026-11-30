/* ============================================================================
   FEATHORIA STUDIO — ADVANCED DESIGN ENGINE v8.1
   - 4 Studio Workspace Themes (Velvet, Ivory, Obsidian OLED, Sage Botanical)
   - Curated Quote & Poetry Vault + Overflow & Auto-Fit Text Guard
   - 3-Stop Custom Gradient Builder, Custom Brand Logo & Creator Brand Kit
   - True Metallic Gradient Foil Export & Direct Clipboard PNG Copy
   - Undo/Redo History, Local Saved Designs & JSON Preset Import/Export
   ============================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* ==========================================================================
     01. DOM REFERENCES
     ========================================================================== */

  const $ = id => document.getElementById(id);

  const elements = {
    quoteInput: $("quoteInput"),
    authorInput: $("authorInput"),
    quotePreview: $("quotePreview"),
    quoteBackground: $("quoteBackground"),
    atmosphereLayer: $("atmosphereLayer"),
    quoteOverlay: $("quoteOverlay"),
    quoteText: $("quoteText"),
    quoteAuthor: $("quoteAuthor"),

    overflowBanner: $("overflowBanner"),
    bannerAutoFitBtn: $("bannerAutoFitBtn"),
    autoFitTextBtn: $("autoFitTextBtn"),
    gridGuideBtn: $("gridGuideBtn"),

    fontSelect: $("fontSelect"),
    fontSize: $("fontSize"),
    letterSpacing: $("letterSpacing"),
    lineHeight: $("lineHeight"),
    textAlign: $("textAlign"),
    textColor: $("textColor"),
    whiteTextBtn: $("whiteTextBtn"),
    darkTextBtn: $("darkTextBtn"),
    textFoilSelect: $("textFoilSelect"),
    authorSize: $("authorSize"),

    saveBrandKitBtn: $("saveBrandKitBtn"),
    applyBrandKitBtn: $("applyBrandKitBtn"),

    boldBtn: $("boldBtn"),
    italicBtn: $("italicBtn"),
    uppercaseBtn: $("uppercaseBtn"),

    useCustomGradientBtn: $("useCustomGradientBtn"),
    gradColor1: $("gradColor1"),
    gradColor2: $("gradColor2"),
    gradMidToggle: $("gradMidToggle"),
    gradMidRow: $("gradMidRow"),
    gradColorMid: $("gradColorMid"),
    gradAngle: $("gradAngle"),

    bgUpload: $("bgUpload"),
    removeCustomBg: $("removeCustomBg"),
    backgroundZoom: $("backgroundZoom"),
    backgroundX: $("backgroundX"),
    backgroundY: $("backgroundY"),
    brightnessRange: $("brightnessRange"),
    blurRange: $("blurRange"),
    overlayRange: $("overlayRange"),

    shadowToggle: $("shadowToggle"),
    atmosphereSelect: $("atmosphereSelect"),
    quoteFrameSelect: $("quoteFrameSelect"),
    logoToggle: $("logoToggle"),
    logo: $("logo"),
    customLogoUpload: $("customLogoUpload"),
    resetLogoBtn: $("resetLogoBtn"),
    watermark: $("watermark"),
    watermarkText: $("watermarkText"),
    watermarkOpacity: $("watermarkOpacity"),
    borderStyle: $("borderStyle"),
    borderRadius: $("borderRadius"),
    aspectSelect: $("aspectSelect"),

    downloadBtn: $("downloadBtn"),
    copyImageBtn: $("copyImageBtn"),
    importJsonBtn: $("importJsonBtn"),
    exportJsonBtn: $("exportJsonBtn"),
    jsonUploadInput: $("jsonUploadInput"),
    exportFormat: $("exportFormat"),
    exportQuality: $("exportQuality"),
    downloadStatus: $("downloadStatus"),

    quoteCounter: $("quoteCounter"),
    authorCounter: $("authorCounter"),

    undoBtn: $("undoBtn"),
    redoBtn: $("redoBtn"),
    quoteLibraryBtn: $("quoteLibraryBtn"),
    saveBtn: $("saveBtn"),
    savedDesignsBtn: $("savedDesignsBtn"),
    savedQuotaHint: $("savedQuotaHint"),

    resetBtn: $("resetBtn"),
    previewResetBtn: $("previewResetBtn"),
    randomBtn: $("randomBtn"),
    inspirationBtn: $("inspirationBtn"),
    inspirationText: $("inspirationText"),

    quoteLibraryDialog: $("quoteLibraryDialog"),
    quoteVaultList: $("quoteVaultList"),
    closeLibraryBtn: $("closeLibraryBtn"),
    closeLibraryBottomBtn: $("closeLibraryBottomBtn"),

    savedDialog: $("savedDialog"),
    savedDesignList: $("savedDesignList"),
    closeSavedBtn: $("closeSavedBtn"),
    closeSavedBottomBtn: $("closeSavedBottomBtn"),

    openProBtn: $("openProBtn"),
    proDialog: $("proDialog"),
    closeProBtn: $("closeProBtn"),
    closeProBottomBtn: $("closeProBottomBtn"),
    checkoutProBtn: $("checkoutProBtn"),
    licenseKeyInput: $("licenseKeyInput"),
    activateLicenseBtn: $("activateLicenseBtn"),
    proStatusText: $("proStatusText"),

    toast: $("toast"),
    formatLabel: $("formatLabel")
  };

  const required = ["quotePreview", "quoteBackground", "quoteOverlay", "quoteText", "quoteAuthor", "downloadBtn"];
  if (required.some(k => !elements[k])) {
    console.error("Feathoria Studio: Required DOM elements are missing.");
    return;
  }

  const {
    quoteInput,
    authorInput,
    quotePreview,
    quoteBackground,
    quoteOverlay,
    quoteText,
    quoteAuthor
  } = elements;

  /* ==========================================================================
     02. CONSTANTS, CURATED VAULT & PRO CONFIGURATION
     ========================================================================== */

  const STORAGE_KEY = "feathoria_studio_designs_v2";
  const PRO_STORAGE_KEY = "feathoria_pro_unlock_v1";
  const BRAND_KIT_STORAGE_KEY = "feathoria_brand_kit_v1";
  const THEME_STORAGE_KEY = "feathoria_studio_theme_v1";

  const PAYMENT_CHECKOUT_URL = "";
  const LICENSE_VERIFY_ENDPOINT = "";

  const LOCAL_DEMO_CODES = new Set(["FEATHORIA-PRO-2026", "FEATHORIA-VIP"]);
  const IS_LOCAL_DEVELOPMENT = ["localhost", "127.0.0.1", "::1"].includes(location.hostname);

  const FREE_SAVED_LIMIT = 5;
  const PRO_SAVED_LIMIT = 50;
  const FREE_ASPECTS = ["square", "portrait"];
  const FREE_TEMPLATES = new Set(["midnight", "minimal", "romantic", "poetry", "vintage"]);

  const STUDIO_THEMES = ["velvet", "ivory", "obsidian", "botanical"];

  const MAX_UPLOAD_SIZE = 8 * 1024 * 1024;
  const MAX_JSON_SIZE = 2 * 1024 * 1024;
  const MAX_IMAGE_DIMENSION = 1800;
  const MAX_HISTORY = 60;
  const HISTORY_DELAY = 300;

  const BACKGROUNDS = [
    "bg1", "bg2", "bg3", "bg4",
    "bg5", "bg6", "bg7", "bg8",
    "bg9", "bg10", "bg11", "bg12"
  ];
  const ASPECTS = ["square", "portrait", "story", "banner"];
  const FILTERS = ["none", "dreamy", "warm", "cool", "bw", "vintage"];
  const FOILS = ["none", "gold", "rose", "aurora", "silver"];
  const ATMOSPHERES = ["none", "vignette", "grain", "sparkle"];
  const FRAMES = ["none", "ornate", "rule", "corner", "glass"];
  const FONTS = [
    "Playfair Display",
    "Lora",
    "Cormorant Garamond",
    "Dancing Script",
    "Roboto",
    "Montserrat",
    "Libre Baskerville",
    "Cinzel"
  ];

  const ASPECT_LABELS = {
    square: "Square · 1:1",
    portrait: "Portrait · 4:5",
    story: "Story · 9:16",
    banner: "Landscape · 16:9"
  };

  const BACKGROUND_PALETTES = {
    bg1: ["#7253b9", "#c09bff"],
    bg2: ["#a77bc4", "#f4a9c2"],
    bg3: ["#e88e75", "#f7d7a2"],
    bg4: ["#00a8c9", "#3558a7"],
    bg5: ["#a94c53", "#f6a56d"],
    bg6: ["#559b83", "#b7e9bb"],
    bg7: ["#080e27", "#283c68"],
    bg8: ["#713a53", "#e6a6b6"],
    bg9: ["#173e35", "#72977a"],
    bg10: ["#171717", "#55515b"],
    bg11: ["#e6d9bd", "#a78e71"],
    bg12: ["#15102e", "#6d4eae", "#d38ba9"]
  };

  const TEMPLATES = {
    midnight: {
      font: "Playfair Display",
      fontSize: 34,
      letterSpacing: 0.5,
      lineHeight: 1.55,
      textAlign: "center",
      textColor: "#f8f5ff",
      textFoil: "none",
      authorSize: 19,
      bold: false,
      italic: false,
      uppercase: false,
      background: "bg7",
      useCustomGradient: false,
      brightness: 100,
      blur: 0,
      overlay: 24,
      filter: "none",
      shadow: true,
      atmosphere: "none",
      quoteFrame: "none",
      borderStyle: "none",
      borderRadius: 20
    },
    minimal: {
      font: "Montserrat",
      fontSize: 28,
      letterSpacing: 1,
      lineHeight: 1.65,
      textAlign: "left",
      textColor: "#ffffff",
      textFoil: "none",
      authorSize: 16,
      bold: false,
      italic: false,
      uppercase: false,
      background: "bg10",
      useCustomGradient: false,
      brightness: 100,
      blur: 0,
      overlay: 18,
      filter: "none",
      shadow: false,
      atmosphere: "none",
      quoteFrame: "none",
      borderStyle: "thin",
      borderRadius: 16
    },
    romantic: {
      font: "Cormorant Garamond",
      fontSize: 36,
      letterSpacing: 0.5,
      lineHeight: 1.5,
      textAlign: "center",
      textColor: "#fff4f7",
      textFoil: "none",
      authorSize: 20,
      bold: false,
      italic: true,
      uppercase: false,
      background: "bg8",
      useCustomGradient: false,
      brightness: 102,
      blur: 0,
      overlay: 20,
      filter: "dreamy",
      shadow: true,
      atmosphere: "none",
      quoteFrame: "none",
      borderStyle: "none",
      borderRadius: 24
    },
    poetry: {
      font: "Lora",
      fontSize: 31,
      letterSpacing: 0,
      lineHeight: 1.75,
      textAlign: "center",
      textColor: "#fffdf7",
      textFoil: "none",
      authorSize: 18,
      bold: false,
      italic: true,
      uppercase: false,
      background: "bg9",
      useCustomGradient: false,
      brightness: 98,
      blur: 0,
      overlay: 24,
      filter: "warm",
      shadow: true,
      atmosphere: "none",
      quoteFrame: "none",
      borderStyle: "none",
      borderRadius: 20
    },
    vintage: {
      font: "Libre Baskerville",
      fontSize: 30,
      letterSpacing: 0.5,
      lineHeight: 1.6,
      textAlign: "center",
      textColor: "#30251d",
      textFoil: "none",
      authorSize: 18,
      bold: false,
      italic: false,
      uppercase: false,
      background: "bg11",
      useCustomGradient: false,
      brightness: 100,
      blur: 0,
      overlay: 6,
      filter: "vintage",
      shadow: false,
      atmosphere: "none",
      quoteFrame: "none",
      borderStyle: "gold",
      borderRadius: 18
    },
    cosmic: {
      font: "Playfair Display",
      fontSize: 34,
      letterSpacing: 0.5,
      lineHeight: 1.55,
      textAlign: "center",
      textColor: "#ffffff",
      textFoil: "aurora",
      authorSize: 19,
      bold: false,
      italic: false,
      uppercase: false,
      background: "bg12",
      useCustomGradient: false,
      brightness: 100,
      blur: 0,
      overlay: 20,
      filter: "none",
      shadow: true,
      atmosphere: "sparkle",
      quoteFrame: "ornate",
      borderStyle: "none",
      borderRadius: 24
    },
    editorial: {
      font: "Cormorant Garamond",
      fontSize: 34,
      letterSpacing: 0.5,
      lineHeight: 1.55,
      textAlign: "center",
      textColor: "#ffffff",
      textFoil: "gold",
      authorSize: 18,
      bold: false,
      italic: false,
      uppercase: false,
      background: "bg10",
      useCustomGradient: false,
      brightness: 96,
      blur: 0,
      overlay: 28,
      filter: "none",
      shadow: true,
      atmosphere: "vignette",
      quoteFrame: "rule",
      borderStyle: "gold",
      borderRadius: 14
    },
    dream: {
      font: "Dancing Script",
      fontSize: 38,
      letterSpacing: 0.5,
      lineHeight: 1.45,
      textAlign: "center",
      textColor: "#ffffff",
      textFoil: "rose",
      authorSize: 20,
      bold: false,
      italic: false,
      uppercase: false,
      background: "bg2",
      useCustomGradient: true,
      gradColor1: "#5e3b8c",
      gradColorMid: "#b5699e",
      gradColor2: "#f4a9c2",
      gradMidEnabled: true,
      gradAngle: 135,
      brightness: 102,
      blur: 0,
      overlay: 16,
      filter: "dreamy",
      shadow: true,
      atmosphere: "sparkle",
      quoteFrame: "none",
      borderStyle: "thin",
      borderRadius: 28
    },
    frosted: {
      font: "Lora",
      fontSize: 30,
      letterSpacing: 0.5,
      lineHeight: 1.65,
      textAlign: "center",
      textColor: "#ffffff",
      textFoil: "silver",
      authorSize: 18,
      bold: false,
      italic: false,
      uppercase: false,
      background: "bg4",
      useCustomGradient: false,
      brightness: 100,
      blur: 2,
      overlay: 18,
      filter: "cool",
      shadow: true,
      atmosphere: "grain",
      quoteFrame: "glass",
      borderStyle: "none",
      borderRadius: 22
    },
    monument: {
      font: "Cinzel",
      fontSize: 30,
      letterSpacing: 2.5,
      lineHeight: 1.55,
      textAlign: "center",
      textColor: "#ffffff",
      textFoil: "gold",
      authorSize: 16,
      bold: true,
      italic: false,
      uppercase: true,
      background: "bg7",
      useCustomGradient: false,
      brightness: 95,
      blur: 0,
      overlay: 30,
      filter: "bw",
      shadow: true,
      atmosphere: "vignette",
      quoteFrame: "corner",
      borderStyle: "double",
      borderRadius: 10
    }
  };

  const QUOTE_VAULT = [
    {
      category: "Poetry",
      quote: "In the quiet between two breaths, a whole season can turn into gold.",
      author: "Feathoria Vault"
    },
    {
      category: "Reflection",
      quote: "We do not see things as they are, we see them as we are.",
      author: "Anaïs Nin"
    },
    {
      category: "Courage",
      quote: "Stillness is not the absence of movement; it is the mastery of center.",
      author: "Feathoria Vault"
    },
    {
      category: "Night & Dawn",
      quote: "Every dawn is an apology from the night for keeping you in the dark.",
      author: "Feathoria Vault"
    },
    {
      category: "Craft",
      quote: "Simplicity is about subtracting the obvious and adding the meaningful.",
      author: "John Maeda"
    },
    {
      category: "Wonder",
      quote: "Hold fast to dreams, for if dreams die life is a broken-winged bird that cannot fly.",
      author: "Langston Hughes"
    }
  ];

  const INSPIRATIONS = [
    "Pair a high-contrast serif headline with a subtle vignette so long quotes stay effortless to read.",
    "Leave generous breathing room around short lines—negative space acts like silence in music.",
    "Try a 3-stop gradient with a warm mid-tone when layering metallic foil typography.",
    "Switch to Portrait or Story aspect ratios for vertical storytelling with extra vertical cadence.",
    "Use Auto-Fit whenever pasting multi-line poetry so no line clips near the frame edge."
  ];

  const DEFAULTS = {
    quote: "",
    author: "",
    font: "Playfair Display",
    fontSize: 32,
    letterSpacing: 0,
    lineHeight: 1.6,
    textAlign: "center",
    textColor: "#ffffff",
    textFoil: "none",
    authorSize: 20,
    bold: false,
    italic: false,
    uppercase: false,
    background: "bg1",
    useCustomGradient: false,
    gradColor1: "#4c2c7a",
    gradColor2: "#d587a3",
    gradMidEnabled: false,
    gradColorMid: "#8b5fbf",
    gradAngle: 135,
    customBackground: null,
    backgroundZoom: 100,
    backgroundX: 50,
    backgroundY: 50,
    brightness: 100,
    blur: 0,
    overlay: 20,
    filter: "none",
    shadow: false,
    atmosphere: "none",
    quoteFrame: "none",
    logo: true,
    customLogo: null,
    watermarkText: "FEATHORIA",
    watermarkOpacity: 70,
    borderStyle: "none",
    borderRadius: 20,
    aspect: "square"
  };

  /* ==========================================================================
     03. STATE
     ========================================================================== */

  let isProUnlocked = readProStatus();
  let state = clone(DEFAULTS);

  let history = [];
  let historyIndex = -1;
  let historyTimer = null;

  let exporting = false;
  let processingUpload = false;
  let verifyingLicense = false;
  let toastTimer = null;
  let uploadToken = 0;
  let renderQueued = false;
  let inspirationIndex = 0;

  /* ==========================================================================
     04. UTILITIES & STUDIO WORKSPACE THEMES
     ========================================================================== */

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function clamp(num, min, max) {
    return Math.min(max, Math.max(min, num));
  }

  function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function setText(id, val) {
    const el = $(id);
    if (el) el.textContent = val;
  }

  function setValue(id, val) {
    const el = $(id);
    if (el && val !== undefined && val !== null) el.value = val;
  }

  function formatNumber(val) {
    return Number(val).toFixed(2).replace(/\.?0+$/, "");
  }

  function validHex(val) {
    return typeof val === "string" && /^#[0-9a-fA-F]{6}$/.test(val);
  }

  function safeFilename(val) {
    return String(val || "creation")
      .normalize("NFKD")
      .replace(/[^\w-]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 45) || "creation";
  }

  function safeString(val, fallback = "") {
    return typeof val === "string" ? val : fallback;
  }

  function escapeHTML(val) {
    return String(val).replace(/[&<>"']/g, ch => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    }[ch]));
  }

  function setStatus(msg, type = "normal") {
    const el = elements.downloadStatus;
    if (!el) return;
    el.textContent = msg;
    el.style.color = type === "error" ? "var(--danger)" : type === "success" ? "var(--success)" : "";
  }

  function showToast(msg) {
    const toast = elements.toast;
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function safeSetAttribute(el, attr, val) {
    if (el) el.setAttribute(attr, String(val));
  }

  function buildCustomGradientCSS(s = state) {
    if (s.gradMidEnabled) {
      return `linear-gradient(${s.gradAngle}deg, ${s.gradColor1}, ${s.gradColorMid}, ${s.gradColor2})`;
    }
    return `linear-gradient(${s.gradAngle}deg, ${s.gradColor1}, ${s.gradColor2})`;
  }

  function applyStudioTheme(themeName, persist = true) {
    const chosen = STUDIO_THEMES.includes(themeName) ? themeName : "velvet";
    document.documentElement.setAttribute("data-theme", chosen);

    document.querySelectorAll("[data-theme-choice]").forEach(btn => {
      const active = btn.dataset.themeChoice === chosen;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, chosen);
      } catch {}
    }
  }

  function initStudioTheme() {
    let saved = "velvet";
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY) || "velvet";
    } catch {}
    applyStudioTheme(saved, false);

    document.querySelectorAll("[data-theme-choice]").forEach(btn => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.themeChoice;
        applyStudioTheme(next, true);
        const labels = {
          velvet: "Midnight Velvet",
          ivory: "Ivory Atelier",
          obsidian: "Obsidian OLED",
          botanical: "Sage Botanical"
        };
        showToast(`Theme switched to ${labels[next] || next}.`);
      });
    });
  }

  /* ==========================================================================
     05. PRO UNLOCK, BRAND KIT & LICENSE VERIFICATION
     ========================================================================== */

  function readProStatus() {
    try {
      const raw = localStorage.getItem(PRO_STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.unlocked !== true) return false;
      const source = String(parsed.source || "");
      if (source === "instant-demo-checkout") return false;
      if (source.startsWith("code:")) {
        const code = source.slice(5).toUpperCase();
        if (LOCAL_DEMO_CODES.has(code) && !IS_LOCAL_DEVELOPMENT) return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  function setProUnlocked(unlocked, source = "pro") {
    isProUnlocked = Boolean(unlocked);
    try {
      localStorage.setItem(
        PRO_STORAGE_KEY,
        JSON.stringify({ unlocked: isProUnlocked, source, updatedAt: new Date().toISOString() })
      );
    } catch (err) {
      console.warn("Could not save Pro unlock state:", err);
    }

    state = normalizeState(state);
    syncProUI();
    renderSavedQuotaHint();
    renderAll(true);
  }

  function syncProUI() {
    document.body.classList.toggle("is-pro-unlocked", isProUnlocked);

    if (elements.openProBtn) {
      elements.openProBtn.classList.toggle("is-unlocked", isProUnlocked);
      elements.openProBtn.textContent = isProUnlocked ? "✓ Pro Active" : "✦ Unlock Pro";
    }

    document.querySelectorAll(".template-grid button").forEach(btn => {
      const name = btn.dataset.template;
      btn.classList.toggle("is-pro-locked", !isProUnlocked && !FREE_TEMPLATES.has(name));
    });

    if (elements.proStatusText) {
      elements.proStatusText.textContent = isProUnlocked
        ? "Feathoria Pro is unlocked on this browser."
        : "Free tier active. Unlock Pro to remove studio limits.";
    }
  }

  function openProDialog(reason = "") {
    if (reason && elements.proStatusText) {
      elements.proStatusText.textContent = reason;
    } else {
      syncProUI();
    }

    if (elements.proDialog?.showModal) {
      if (!elements.proDialog.open) elements.proDialog.showModal();
    } else {
      elements.proDialog?.setAttribute("open", "");
    }
  }

  function closeProDialog() {
    if (elements.proDialog?.close) {
      elements.proDialog.close();
    } else {
      elements.proDialog?.removeAttribute("open");
    }
  }

  function requirePro(featureLabel) {
    if (isProUnlocked) return true;
    showToast(`"${featureLabel}" requires Feathoria Pro.`);
    openProDialog(`Unlock Feathoria Pro to use ${featureLabel}.`);
    return false;
  }

  async function verifyLicenseCode(code) {
    if (LICENSE_VERIFY_ENDPOINT) {
      const res = await fetch(LICENSE_VERIFY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });
      if (!res.ok) throw new Error("Verification request failed");
      const data = await res.json();
      return Boolean(data && data.valid);
    }
    return IS_LOCAL_DEVELOPMENT && LOCAL_DEMO_CODES.has(code);
  }

  elements.openProBtn?.addEventListener("click", () => openProDialog());
  elements.closeProBtn?.addEventListener("click", closeProDialog);
  elements.closeProBottomBtn?.addEventListener("click", closeProDialog);
  elements.proDialog?.addEventListener("click", e => {
    if (e.target === elements.proDialog) closeProDialog();
  });

  window.addEventListener("storage", event => {
    if (event.key === PRO_STORAGE_KEY) {
      isProUnlocked = readProStatus();
      state = normalizeState(state);
      syncProUI();
      renderSavedQuotaHint();
      renderAll(true);
    }
  });

  elements.checkoutProBtn?.addEventListener("click", () => {
    if (PAYMENT_CHECKOUT_URL) {
      window.open(PAYMENT_CHECKOUT_URL, "_blank", "noopener,noreferrer");
      showToast("Checkout opened in a new tab.");
      return;
    }
    if (elements.proStatusText) {
      elements.proStatusText.textContent =
        "Online checkout is not configured yet. Add your real payment-provider checkout URL before accepting payments.";
    }
    showToast("Checkout is not configured yet.");
  });

  elements.activateLicenseBtn?.addEventListener("click", async () => {
    if (verifyingLicense) return;
    const code = (elements.licenseKeyInput?.value || "").trim().toUpperCase();
    if (!code) {
      showToast("Please enter an unlock code.");
      return;
    }

    verifyingLicense = true;
    elements.activateLicenseBtn.disabled = true;
    if (elements.proStatusText) elements.proStatusText.textContent = "Verifying code...";

    try {
      const valid = await verifyLicenseCode(code);
      if (valid) {
        setProUnlocked(true, `code:${code}`);
        closeProDialog();
        showToast("Feathoria Pro activated! ✨");
      } else {
        if (elements.proStatusText) {
          elements.proStatusText.textContent = IS_LOCAL_DEVELOPMENT
            ? "Invalid code. Use a valid license, or the local demo code while testing on localhost."
            : "Invalid license code. Please check the code from your purchase confirmation.";
        }
        showToast("Invalid unlock code.");
      }
    } catch (err) {
      console.error("License verification error:", err);
      if (elements.proStatusText) {
        elements.proStatusText.textContent = "Could not verify code right now. Please try again.";
      }
      showToast("Verification error.");
    } finally {
      verifyingLicense = false;
      elements.activateLicenseBtn.disabled = false;
    }
  });

  // Creator Brand Kit (Pro)
  elements.saveBrandKitBtn?.addEventListener("click", () => {
    if (!requirePro("Creator Brand Kit")) return;
    readControls();

    const kit = {
      font: state.font,
      textColor: state.textColor,
      textFoil: state.textFoil,
      letterSpacing: state.letterSpacing,
      lineHeight: state.lineHeight,
      textAlign: state.textAlign,
      shadow: state.shadow,
      background: state.background,
      useCustomGradient: state.useCustomGradient,
      gradColor1: state.gradColor1,
      gradColor2: state.gradColor2,
      gradMidEnabled: state.gradMidEnabled,
      gradColorMid: state.gradColorMid,
      gradAngle: state.gradAngle,
      logo: state.logo,
      customLogo: state.customLogo,
      watermarkText: state.watermarkText,
      watermarkOpacity: state.watermarkOpacity,
      borderStyle: state.borderStyle,
      borderRadius: state.borderRadius
    };

    try {
      localStorage.setItem(BRAND_KIT_STORAGE_KEY, JSON.stringify(kit));
      showToast("Brand Kit saved! Apply it anytime.");
    } catch {
      showToast("Could not save Brand Kit in this browser.");
    }
  });

  elements.applyBrandKitBtn?.addEventListener("click", () => {
    if (!requirePro("Creator Brand Kit")) return;
    try {
      const raw = localStorage.getItem(BRAND_KIT_STORAGE_KEY);
      if (!raw) {
        showToast("No saved Brand Kit yet. Click 'Save as Brand Kit' first.");
        return;
      }
      const kit = JSON.parse(raw);
      if (!kit || typeof kit !== "object") throw new Error("Invalid kit");

      state = normalizeState({
        ...state,
        ...kit,
        customBackground: null
      });
      if (elements.bgUpload) elements.bgUpload.value = "";
      renderAll(true);
      recordHistory(true);
      showToast("Brand Kit applied! ✨");
    } catch {
      showToast("Saved Brand Kit could not be loaded.");
    }
  });

  /* ==========================================================================
     06. OVERFLOW DETECTION, GUIDES & AUTO-FIT TEXT GUARD
     ========================================================================== */

  function checkTextOverflow() {
    if (!elements.overflowBanner || !quoteOverlay) return false;
    const isOverflowing = quoteOverlay.scrollHeight > quoteOverlay.clientHeight + 2;
    elements.overflowBanner.hidden = !isOverflowing;
    return isOverflowing;
  }

  function autoFitTextSize() {
    clearTimeout(historyTimer);
    readControls();

    const minQuoteSize = 14;
    const minAuthorSize = 12;
    let changed = false;

    renderAll(false);
    while (quoteOverlay.scrollHeight > quoteOverlay.clientHeight + 2 && state.fontSize > minQuoteSize) {
      state.fontSize = Math.max(minQuoteSize, state.fontSize - 1);
      if (state.authorSize > minAuthorSize && state.authorSize > Math.round(state.fontSize * 0.65)) {
        state.authorSize = Math.max(minAuthorSize, state.authorSize - 1);
      }
      applyTypography();
      changed = true;
    }

    renderControls();
    checkTextOverflow();
    if (changed) {
      recordHistory(true);
      showToast(`Text fitted cleanly at ${state.fontSize} px.`);
    } else {
      showToast("Text already fits within the canvas.");
    }
  }

  elements.autoFitTextBtn?.addEventListener("click", autoFitTextSize);
  elements.bannerAutoFitBtn?.addEventListener("click", autoFitTextSize);

  elements.gridGuideBtn?.addEventListener("click", () => {
    const active = quotePreview.classList.toggle("show-guides");
    safeSetAttribute(elements.gridGuideBtn, "aria-pressed", active);
  });

  /* ==========================================================================
     07. STATE NORMALIZATION & HISTORY
     ========================================================================== */

  function isValidRasterDataUrl(str, maxBytes = 12 * 1024 * 1024) {
    return (
      typeof str === "string" &&
      /^data:image\/(?:jpeg|png|webp);base64,/i.test(str) &&
      str.length <= maxBytes
    );
  }

  function normalizeState(input) {
    const src = input && typeof input === "object" ? input : {};
    const out = { ...clone(DEFAULTS), ...src };

    out.quote = safeString(out.quote).slice(0, 1200);
    out.author = safeString(out.author).slice(0, 80);
    out.font = FONTS.includes(out.font) ? out.font : DEFAULTS.font;
    out.background = BACKGROUNDS.includes(out.background) ? out.background : DEFAULTS.background;
    out.aspect = ASPECTS.includes(out.aspect) ? out.aspect : DEFAULTS.aspect;
    out.filter = FILTERS.includes(out.filter) ? out.filter : DEFAULTS.filter;
    out.textAlign = ["left", "center", "right"].includes(out.textAlign) ? out.textAlign : "center";
    out.textColor = validHex(out.textColor) ? out.textColor : DEFAULTS.textColor;

    out.gradColor1 = validHex(out.gradColor1) ? out.gradColor1 : DEFAULTS.gradColor1;
    out.gradColor2 = validHex(out.gradColor2) ? out.gradColor2 : DEFAULTS.gradColor2;
    out.gradColorMid = validHex(out.gradColorMid) ? out.gradColorMid : DEFAULTS.gradColorMid;
    out.gradMidEnabled = Boolean(out.gradMidEnabled);
    out.gradAngle = clamp(Number.isFinite(Number(out.gradAngle)) ? Number(out.gradAngle) : DEFAULTS.gradAngle, 0, 360);
    out.useCustomGradient = Boolean(out.useCustomGradient);

    out.textFoil = FOILS.includes(out.textFoil) ? out.textFoil : "none";
    out.atmosphere = ATMOSPHERES.includes(out.atmosphere) ? out.atmosphere : "none";
    out.quoteFrame = FRAMES.includes(out.quoteFrame) ? out.quoteFrame : "none";

    const numeric = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
    out.fontSize = clamp(numeric(out.fontSize, DEFAULTS.fontSize), 14, 150);
    out.letterSpacing = clamp(numeric(out.letterSpacing, 0), -5, 15);
    out.lineHeight = clamp(numeric(out.lineHeight, DEFAULTS.lineHeight), 0.8, 3);
    out.authorSize = clamp(numeric(out.authorSize, DEFAULTS.authorSize), 8, 100);

    out.backgroundZoom = clamp(numeric(out.backgroundZoom, 100), 50, 300);
    out.backgroundX = clamp(numeric(out.backgroundX, 50), 0, 100);
    out.backgroundY = clamp(numeric(out.backgroundY, 50), 0, 100);
    out.brightness = clamp(numeric(out.brightness, 100), 0, 200);
    out.blur = clamp(numeric(out.blur, 0), 0, 20);
    out.overlay = clamp(numeric(out.overlay, 20), 0, 100);
    out.watermarkOpacity = clamp(numeric(out.watermarkOpacity, 70), 0, 100);
    out.borderRadius = clamp(numeric(out.borderRadius, 20), 0, 100);
    out.watermarkText = safeString(out.watermarkText, DEFAULTS.watermarkText).slice(0, 30);

    out.bold = Boolean(out.bold);
    out.italic = Boolean(out.italic);
    out.uppercase = Boolean(out.uppercase);
    out.shadow = Boolean(out.shadow);
    out.logo = Boolean(out.logo);

    if (!isProUnlocked) {
      out.customBackground = null;
      out.customLogo = null;
      out.useCustomGradient = false;
      out.gradMidEnabled = false;
      out.textFoil = "none";
      out.atmosphere = "none";
      out.quoteFrame = "none";
      out.logo = true;
      out.watermarkText = DEFAULTS.watermarkText;
      if (!FREE_ASPECTS.includes(out.aspect)) {
        out.aspect = "square";
      }
    } else {
      if (!isValidRasterDataUrl(out.customBackground)) out.customBackground = null;
      if (!isValidRasterDataUrl(out.customLogo, 3 * 1024 * 1024)) out.customLogo = null;
    }

    if (!["none", "thin", "gold", "double"].includes(out.borderStyle)) {
      out.borderStyle = "none";
    }

    return out;
  }

  function snapshot() {
    return clone(state);
  }

  function updateHistoryButtons() {
    if (elements.undoBtn) elements.undoBtn.disabled = historyIndex <= 0;
    if (elements.redoBtn) elements.redoBtn.disabled = historyIndex >= history.length - 1;
  }

  function resetHistory() {
    clearTimeout(historyTimer);
    history = [snapshot()];
    historyIndex = 0;
    updateHistoryButtons();
  }

  function commitHistory() {
    clearTimeout(historyTimer);
    const next = snapshot();
    const cur = history[historyIndex];
    if (cur && JSON.stringify(cur) === JSON.stringify(next)) {
      updateHistoryButtons();
      return;
    }
    history = history.slice(0, historyIndex + 1);
    history.push(next);
    if (history.length > MAX_HISTORY) history.shift();
    historyIndex = history.length - 1;
    updateHistoryButtons();
  }

  function recordHistory(immediate = false) {
    clearTimeout(historyTimer);
    if (immediate) return commitHistory();
    historyTimer = setTimeout(commitHistory, HISTORY_DELAY);
  }

  function undo() {
    clearTimeout(historyTimer);
    if (historyIndex <= 0) return;
    historyIndex--;
    state = normalizeState(clone(history[historyIndex]));
    renderAll(true);
    updateHistoryButtons();
    showToast("Undo complete.");
  }

  function redo() {
    clearTimeout(historyTimer);
    if (historyIndex >= history.length - 1) return;
    historyIndex++;
    state = normalizeState(clone(history[historyIndex]));
    renderAll(true);
    updateHistoryButtons();
    showToast("Redo complete.");
  }

  elements.undoBtn?.addEventListener("click", undo);
  elements.redoBtn?.addEventListener("click", redo);

  /* ==========================================================================
     08. CONTROLS & RENDERING
     ========================================================================== */

  function readControls() {
    state.quote = quoteInput?.value ?? state.quote;
    state.author = authorInput?.value ?? state.author;
    state.font = elements.fontSelect?.value ?? state.font;
    state.fontSize = Number(elements.fontSize?.value ?? state.fontSize);
    state.letterSpacing = Number(elements.letterSpacing?.value ?? state.letterSpacing);
    state.lineHeight = Number(elements.lineHeight?.value ?? state.lineHeight);
    state.textAlign = elements.textAlign?.value ?? state.textAlign;
    state.textColor = elements.textColor?.value ?? state.textColor;
    state.textFoil = elements.textFoilSelect?.value ?? state.textFoil;
    state.authorSize = Number(elements.authorSize?.value ?? state.authorSize);

    state.gradColor1 = elements.gradColor1?.value ?? state.gradColor1;
    state.gradColor2 = elements.gradColor2?.value ?? state.gradColor2;
    state.gradMidEnabled = Boolean(elements.gradMidToggle?.checked);
    state.gradColorMid = elements.gradColorMid?.value ?? state.gradColorMid;
    state.gradAngle = Number(elements.gradAngle?.value ?? state.gradAngle);

    state.bold = elements.boldBtn?.getAttribute("aria-pressed") === "true";
    state.italic = elements.italicBtn?.getAttribute("aria-pressed") === "true";
    state.uppercase = elements.uppercaseBtn?.getAttribute("aria-pressed") === "true";

    state.backgroundZoom = Number(elements.backgroundZoom?.value ?? state.backgroundZoom);
    state.backgroundX = Number(elements.backgroundX?.value ?? state.backgroundX);
    state.backgroundY = Number(elements.backgroundY?.value ?? state.backgroundY);
    state.brightness = Number(elements.brightnessRange?.value ?? state.brightness);
    state.blur = Number(elements.blurRange?.value ?? state.blur);
    state.overlay = Number(elements.overlayRange?.value ?? state.overlay);

    state.shadow = Boolean(elements.shadowToggle?.checked);
    state.atmosphere = elements.atmosphereSelect?.value ?? state.atmosphere;
    state.quoteFrame = elements.quoteFrameSelect?.value ?? state.quoteFrame;
    state.logo = Boolean(elements.logoToggle?.checked);
    state.watermarkText = elements.watermarkText?.value ?? state.watermarkText;
    state.watermarkOpacity = Number(elements.watermarkOpacity?.value ?? state.watermarkOpacity);

    state.borderStyle = elements.borderStyle?.value ?? state.borderStyle;
    state.borderRadius = Number(elements.borderRadius?.value ?? state.borderRadius);
    state.aspect = elements.aspectSelect?.value ?? state.aspect;

    state = normalizeState(state);
    return state;
  }

  function renderOutputs() {
    setText("fontSizeValue", `${state.fontSize} px`);
    setText("letterSpacingValue", `${formatNumber(state.letterSpacing)} px`);
    setText("lineHeightValue", formatNumber(state.lineHeight));
    setText("authorSizeValue", `${state.authorSize} px`);
    setText("textColorValue", state.textColor.toUpperCase());

    setText("gradColor1Value", state.gradColor1.toUpperCase());
    setText("gradColor2Value", state.gradColor2.toUpperCase());
    setText("gradColorMidValue", state.gradColorMid.toUpperCase());
    setText("gradAngleValue", `${state.gradAngle}°`);

    setText("backgroundZoomValue", `${state.backgroundZoom}%`);
    setText("backgroundXValue", `${state.backgroundX}%`);
    setText("backgroundYValue", `${state.backgroundY}%`);
    setText("brightnessValue", `${state.brightness}%`);
    setText("blurValue", `${state.blur} px`);
    setText("overlayValue", `${state.overlay}%`);

    setText("watermarkOpacityValue", `${state.watermarkOpacity}%`);
    setText("borderRadiusValue", `${state.borderRadius} px`);
  }

  function renderControls() {
    const map = {
      quoteInput: state.quote,
      authorInput: state.author,
      fontSelect: state.font,
      fontSize: state.fontSize,
      letterSpacing: state.letterSpacing,
      lineHeight: state.lineHeight,
      textAlign: state.textAlign,
      textColor: state.textColor,
      textFoilSelect: state.textFoil,
      authorSize: state.authorSize,
      gradColor1: state.gradColor1,
      gradColor2: state.gradColor2,
      gradColorMid: state.gradColorMid,
      gradAngle: state.gradAngle,
      backgroundZoom: state.backgroundZoom,
      backgroundX: state.backgroundX,
      backgroundY: state.backgroundY,
      brightnessRange: state.brightness,
      blurRange: state.blur,
      overlayRange: state.overlay,
      atmosphereSelect: state.atmosphere,
      quoteFrameSelect: state.quoteFrame,
      watermarkText: state.watermarkText,
      watermarkOpacity: state.watermarkOpacity,
      borderStyle: state.borderStyle,
      borderRadius: state.borderRadius,
      aspectSelect: state.aspect
    };
    Object.entries(map).forEach(([id, v]) => setValue(id, v));

    safeSetAttribute(elements.boldBtn, "aria-pressed", state.bold);
    safeSetAttribute(elements.italicBtn, "aria-pressed", state.italic);
    safeSetAttribute(elements.uppercaseBtn, "aria-pressed", state.uppercase);

    if (elements.shadowToggle) elements.shadowToggle.checked = state.shadow;
    if (elements.logoToggle) elements.logoToggle.checked = state.logo;
    if (elements.gradMidToggle) elements.gradMidToggle.checked = state.gradMidEnabled;
    if (elements.gradMidRow) elements.gradMidRow.hidden = !state.gradMidEnabled;
    if (elements.removeCustomBg) elements.removeCustomBg.hidden = !state.customBackground;
    if (elements.resetLogoBtn) elements.resetLogoBtn.hidden = !state.customLogo;

    if (elements.useCustomGradientBtn) {
      elements.useCustomGradientBtn.textContent = state.useCustomGradient ? "Active" : "Apply";
      elements.useCustomGradientBtn.setAttribute("aria-pressed", String(state.useCustomGradient));
    }

    renderOutputs();
    renderBackgroundButtons();
    renderFilterButtons();
  }

  function renderBackgroundButtons() {
    document.querySelectorAll(".background-swatch").forEach(btn => {
      const active =
        !state.customBackground &&
        !state.useCustomGradient &&
        btn.dataset.background === state.background;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function renderFilterButtons() {
    document.querySelectorAll("[data-filter]").forEach(btn => {
      const active = btn.dataset.filter === state.filter;
      btn.classList.toggle("active-filter", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function applyText() {
    quoteText.textContent = state.quote.trim() || "Your words will live here...";
    quoteAuthor.textContent = state.author.trim() ? `— ${state.author.trim()}` : "";
    setText("quoteCounter", `${state.quote.length} / 1200`);
    setText("authorCounter", `${state.author.length} / 80`);
  }

  function applyTypography() {
    const quoteFontStack = `"${state.font}", Georgia, serif`;
    const authorFontStack = `"${state.font}", sans-serif`;

    quoteText.style.fontFamily = quoteFontStack;
    quoteText.style.fontSize = `${state.fontSize}px`;
    quoteText.style.letterSpacing = `${state.letterSpacing}px`;
    quoteText.style.lineHeight = String(state.lineHeight);
    quoteText.style.textAlign = state.textAlign;
    quoteText.style.fontWeight = state.bold ? "700" : "400";
    quoteText.style.fontStyle = state.italic ? "italic" : "normal";
    quoteText.style.textTransform = state.uppercase ? "uppercase" : "none";

    quoteAuthor.style.fontFamily = authorFontStack;
    quoteAuthor.style.fontSize = `${state.authorSize}px`;
    quoteAuthor.style.letterSpacing = `${Math.max(0, state.letterSpacing * 0.5)}px`;
    quoteAuthor.style.textAlign = state.textAlign;
    quoteAuthor.style.fontWeight = state.bold ? "600" : "400";
    quoteAuthor.style.fontStyle = state.italic ? "italic" : "normal";
    quoteAuthor.style.textTransform = state.uppercase ? "uppercase" : "none";

    FOILS.forEach(f => {
      if (f !== "none") quotePreview.classList.remove(`foil-${f}`);
    });
    if (state.textFoil && state.textFoil !== "none") {
      quotePreview.classList.add(`foil-${state.textFoil}`);
      quoteText.style.color = "";
      quoteAuthor.style.color = "";
    } else {
      quoteText.style.color = state.textColor;
      quoteAuthor.style.color = state.textColor;
    }

    quotePreview.classList.toggle("text-shadow", state.shadow);
    quoteOverlay.style.textAlign = state.textAlign;
  }

  function applyBackgroundAndCanvas() {
    // Aspect ratio classes match own.css (.square, .portrait, .story, .banner)
    ASPECTS.forEach(a => quotePreview.classList.remove(a));
    quotePreview.classList.add(state.aspect);
    quotePreview.style.borderRadius = `${state.borderRadius}px`;
    quotePreview.dataset.border = state.borderStyle;

    // Atmosphere classes match own.css (.fx-vignette, .fx-grain, .fx-sparkle)
    ATMOSPHERES.forEach(fx => {
      if (fx !== "none") quotePreview.classList.remove(`fx-${fx}`);
    });
    if (state.atmosphere && state.atmosphere !== "none") {
      quotePreview.classList.add(`fx-${state.atmosphere}`);
    }

    // Editorial frame classes match own.css (.frame-ornate, .frame-rule, .frame-corner, .frame-glass)
    FRAMES.forEach(fr => {
      if (fr !== "none") quotePreview.classList.remove(`frame-${fr}`);
    });
    if (state.quoteFrame && state.quoteFrame !== "none") {
      quotePreview.classList.add(`frame-${state.quoteFrame}`);
    }

    BACKGROUNDS.forEach(bg => quoteBackground.classList.remove(bg));
    FILTERS.forEach(f => quoteBackground.classList.remove(`filter-${f}`));

    if (state.customBackground) {
      quoteBackground.style.backgroundImage = `url("${state.customBackground}")`;
    } else if (state.useCustomGradient) {
      quoteBackground.style.backgroundImage = buildCustomGradientCSS(state);
    } else {
      quoteBackground.style.backgroundImage = "";
      quoteBackground.classList.add(state.background);
    }

    const isCreamAutoDark =
      !state.customBackground &&
      !state.useCustomGradient &&
      state.background === "bg11" &&
      state.textFoil === "none" &&
      state.textColor.toLowerCase() === "#ffffff";
    quotePreview.classList.toggle("bg11-active", isCreamAutoDark);
    if (isCreamAutoDark) {
      quoteText.style.color = "";
      quoteAuthor.style.color = "";
    }

    if (state.filter && state.filter !== "none") {
      quoteBackground.classList.add(`filter-${state.filter}`);
    }

    const scale = state.backgroundZoom / 100;
    const panX = (state.backgroundX - 50) * 0.4;
    const panY = (state.backgroundY - 50) * 0.4;
    quoteBackground.style.backgroundPosition = `${state.backgroundX}% ${state.backgroundY}%`;
    quoteBackground.style.transform = `translate3d(${panX}%, ${panY}%, 0) scale(${scale})`;

    // Compose brightness/blur with active preset filter
    const filterMap = {
      dreamy: "contrast(0.95) saturate(1.22) brightness(1.03)",
      warm: "sepia(0.25) saturate(1.25)",
      cool: "hue-rotate(15deg) saturate(1.1)",
      bw: "grayscale(1) contrast(1.05)",
      vintage: "sepia(0.45) contrast(0.92)"
    };
    const filterParts = [];
    if (filterMap[state.filter]) filterParts.push(filterMap[state.filter]);
    if (state.brightness !== 100) filterParts.push(`brightness(${state.brightness}%)`);
    if (state.blur > 0) filterParts.push(`blur(${state.blur}px)`);
    quoteBackground.style.filter = filterParts.length ? filterParts.join(" ") : "";

    // Dark overlay via CSS variable consumed by .quote-background::after
    quoteBackground.style.setProperty("--overlay-opacity", String(clamp(state.overlay / 100, 0, 1)));
  }

  function applyWatermark() {
    const wm = elements.watermark;
    const badge = elements.logo;

    if (badge) {
      badge.hidden = !state.logo;
      badge.src = state.customLogo || "logo.jpg";
    }

    if (wm) {
      wm.hidden = !state.logo;
      wm.style.opacity = String(clamp(state.watermarkOpacity / 100, 0, 1));
      wm.textContent = (state.watermarkText || DEFAULTS.watermarkText).trim() || DEFAULTS.watermarkText;
    }
  }

  function syncFormatLabel() {
    if (!elements.formatLabel) return;
    elements.formatLabel.textContent = ASPECT_LABELS[state.aspect] || "Square · 1:1";
  }

  function renderAll(syncControlsToo = false) {
    if (syncControlsToo) {
      renderControls();
    } else {
      renderOutputs();
      renderBackgroundButtons();
      renderFilterButtons();
    }
    applyText();
    applyTypography();
    applyBackgroundAndCanvas();
    applyWatermark();
    syncFormatLabel();
    checkTextOverflow();
  }

  function scheduleRender() {
    if (renderQueued) return;
    renderQueued = true;
    requestAnimationFrame(() => {
      renderQueued = false;
      readControls();
      renderAll(false);
      recordHistory(false);
    });
  }

  /* ==========================================================================
     09. FILE UPLOADS, TEMPLATES, VAULT & SAVED DESIGNS
     ========================================================================== */

  function readFileAsDataUrl(file, maxBytes) {
    return new Promise((resolve, reject) => {
      if (!file) return reject(new Error("No file selected."));
      if (file.size > maxBytes) {
        return reject(new Error(`File exceeds ${Math.round(maxBytes / (1024 * 1024))} MB limit.`));
      }
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("Failed to read file."));
      reader.readAsDataURL(file);
    });
  }

  function readFileAsText(file, maxBytes) {
    return new Promise((resolve, reject) => {
      if (!file) return reject(new Error("No file selected."));
      if (file.size > maxBytes) {
        return reject(new Error(`File exceeds ${Math.round(maxBytes / (1024 * 1024))} MB limit.`));
      }
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("Failed to read file."));
      reader.readAsText(file);
    });
  }

  function downscaleDataUrl(dataUrl, maxDim = MAX_IMAGE_DIMENSION, mime = "image/jpeg", quality = 0.9) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) return reject(new Error("Invalid image dimensions."));

        const largest = Math.max(w, h);
        const ratio = largest > maxDim ? maxDim / largest : 1;
        const targetW = Math.max(1, Math.round(w * ratio));
        const targetH = Math.max(1, Math.round(h * ratio));

        const canvas = document.createElement("canvas");
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas unavailable."));
        ctx.drawImage(img, 0, 0, targetW, targetH);

        const outMime = mime === "image/png" ? "image/png" : "image/jpeg";
        resolve(canvas.toDataURL(outMime, quality));
      };
      img.onerror = () => reject(new Error("Could not decode image."));
      img.src = dataUrl;
    });
  }

  elements.bgUpload?.addEventListener("change", async e => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!requirePro("Custom Background Upload")) {
      e.target.value = "";
      return;
    }

    if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) {
      showToast("Please upload a JPG, PNG, or WebP image.");
      e.target.value = "";
      return;
    }

    const token = ++uploadToken;
    processingUpload = true;
    try {
      const rawUrl = await readFileAsDataUrl(file, MAX_UPLOAD_SIZE);
      const outputMime = file.type === "image/png" ? "image/png" : "image/jpeg";
      const processed = await downscaleDataUrl(rawUrl, MAX_IMAGE_DIMENSION, outputMime, 0.92);
      if (token !== uploadToken) return;

      state.customBackground = processed;
      state.useCustomGradient = false;
      state = normalizeState(state);
      renderAll(true);
      recordHistory(true);
      showToast("Custom background applied.");
    } catch (err) {
      if (token !== uploadToken) return;
      console.error(err);
      showToast(err.message || "Could not load background image.");
    } finally {
      if (token === uploadToken) {
        processingUpload = false;
        e.target.value = "";
      }
    }
  });

  elements.removeCustomBg?.addEventListener("click", () => {
    uploadToken++;
    state.customBackground = null;
    if (elements.bgUpload) elements.bgUpload.value = "";
    renderAll(true);
    recordHistory(true);
    showToast("Custom background removed.");
  });

  elements.customLogoUpload?.addEventListener("change", async e => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!requirePro("Custom Brand Logo")) {
      e.target.value = "";
      return;
    }

    if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) {
      showToast("Please upload a PNG, JPG, or WebP logo.");
      e.target.value = "";
      return;
    }

    try {
      const rawUrl = await readFileAsDataUrl(file, 4 * 1024 * 1024);
      const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
      const processed = await downscaleDataUrl(rawUrl, 512, mime, 0.92);
      state.customLogo = processed;
      state.logo = true;
      state = normalizeState(state);
      renderAll(true);
      recordHistory(true);
      showToast("Custom brand badge uploaded.");
    } catch (err) {
      console.error(err);
      showToast(err.message || "Could not load logo.");
    } finally {
      e.target.value = "";
    }
  });

  elements.resetLogoBtn?.addEventListener("click", () => {
    state.customLogo = null;
    if (elements.customLogoUpload) elements.customLogoUpload.value = "";
    renderAll(true);
    recordHistory(true);
    showToast("Restored default Feathoria icon.");
  });

  // Templates
  document.querySelectorAll(".template-grid button").forEach(btn => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.template;
      const tpl = TEMPLATES[name];
      if (!tpl) return;

      if (!isProUnlocked && !FREE_TEMPLATES.has(name)) {
        requirePro(`${name.charAt(0).toUpperCase() + name.slice(1)} Template`);
        return;
      }

      state = normalizeState({
        ...state,
        ...tpl,
        customBackground: null
      });
      renderAll(true);
      recordHistory(true);
      showToast(`Applied "${name}" template.`);
    });
  });

  // Curated Quote Vault Dialog
  function openQuoteLibrary() {
    if (elements.quoteVaultList) {
      elements.quoteVaultList.innerHTML = QUOTE_VAULT.map((item, idx) => `
        <article class="vault-card" data-vault-index="${idx}">
          <span class="vault-category">${escapeHTML(item.category)}</span>
          <p class="vault-quote">"${escapeHTML(item.quote)}"</p>
          <p class="vault-author">— ${escapeHTML(item.author)}</p>
          <button type="button" class="use-vault-quote" data-vault-index="${idx}">Use Quote</button>
        </article>
      `).join("");
    }

    if (elements.quoteLibraryDialog?.showModal) {
      if (!elements.quoteLibraryDialog.open) elements.quoteLibraryDialog.showModal();
    } else {
      elements.quoteLibraryDialog?.setAttribute("open", "");
    }
  }

  function closeQuoteLibrary() {
    if (elements.quoteLibraryDialog?.close) {
      elements.quoteLibraryDialog.close();
    } else {
      elements.quoteLibraryDialog?.removeAttribute("open");
    }
  }

  elements.quoteLibraryBtn?.addEventListener("click", openQuoteLibrary);
  elements.closeLibraryBtn?.addEventListener("click", closeQuoteLibrary);
  elements.closeLibraryBottomBtn?.addEventListener("click", closeQuoteLibrary);
  elements.quoteLibraryDialog?.addEventListener("click", e => {
    if (e.target === elements.quoteLibraryDialog) closeQuoteLibrary();
    const btn = e.target.closest(".use-vault-quote");
    if (btn) {
      const idx = Number(btn.dataset.vaultIndex);
      const entry = QUOTE_VAULT[idx];
      if (entry) {
        state.quote = entry.quote;
        state.author = entry.author;
        state = normalizeState(state);
        renderAll(true);
        recordHistory(true);
        closeQuoteLibrary();
        showToast("Quote inserted into studio.");
      }
    }
  });

  // Saved Designs Storage
  function readSavedDesigns() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeSavedDesigns(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return true;
    } catch (err) {
      console.warn("Could not write saved designs:", err);
      return false;
    }
  }

  function getSavedLimit() {
    return isProUnlocked ? PRO_SAVED_LIMIT : FREE_SAVED_LIMIT;
  }

  function renderSavedQuotaHint() {
    if (!elements.savedQuotaHint) return;
    const count = readSavedDesigns().length;
    const limit = getSavedLimit();
    elements.savedQuotaHint.textContent = `${count} / ${limit} saved slots used on this device.`;
  }

  function renderSavedDesignsList() {
    const container = elements.savedDesignList;
    if (!container) return;

    const list = readSavedDesigns();
    renderSavedQuotaHint();

    if (!list.length) {
      container.innerHTML = `<p class="empty-state">No saved designs yet. Click <strong>Save design</strong> to store a snapshot.</p>`;
      return;
    }

    container.innerHTML = list.map(item => {
      const title = escapeHTML((item.data?.quote || "Untitled Quote").slice(0, 65));
      const author = item.data?.author ? escapeHTML(item.data.author) : "Anonymous";
      const dateStr = item.savedAt ? new Date(item.savedAt).toLocaleDateString() : "";
      return `
        <div class="saved-item" data-id="${escapeHTML(item.id)}">
          <div class="saved-item-meta">
            <strong>${title}</strong>
            <span>${author}${dateStr ? ` · ${escapeHTML(dateStr)}` : ""}</span>
          </div>
          <div class="saved-item-actions">
            <button type="button" class="load-saved-btn" data-id="${escapeHTML(item.id)}">Load</button>
            <button type="button" class="delete-saved-btn" data-id="${escapeHTML(item.id)}">Delete</button>
          </div>
        </div>
      `;
    }).join("");
  }

  function openSavedDialog() {
    renderSavedDesignsList();
    if (elements.savedDialog?.showModal) {
      if (!elements.savedDialog.open) elements.savedDialog.showModal();
    } else {
      elements.savedDialog?.setAttribute("open", "");
    }
  }

  function closeSavedDialog() {
    if (elements.savedDialog?.close) {
      elements.savedDialog.close();
    } else {
      elements.savedDialog?.removeAttribute("open");
    }
  }

  elements.saveBtn?.addEventListener("click", () => {
    readControls();
    const list = readSavedDesigns();
    const limit = getSavedLimit();

    if (list.length >= limit) {
      if (!isProUnlocked) {
        requirePro(`Saving more than ${FREE_SAVED_LIMIT} designs`);
      } else {
        showToast(`Saved limit (${PRO_SAVED_LIMIT}) reached. Delete an older design first.`);
      }
      return;
    }

    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      savedAt: new Date().toISOString(),
      data: snapshot()
    };
    list.unshift(entry);

    if (writeSavedDesigns(list)) {
      renderSavedQuotaHint();
      showToast("Design saved locally.");
    } else {
      showToast("Storage full—try removing a custom image or old design.");
    }
  });

  elements.savedDesignsBtn?.addEventListener("click", openSavedDialog);
  elements.closeSavedBtn?.addEventListener("click", closeSavedDialog);
  elements.closeSavedBottomBtn?.addEventListener("click", closeSavedDialog);
  elements.savedDialog?.addEventListener("click", e => {
    if (e.target === elements.savedDialog) closeSavedDialog();

    const loadBtn = e.target.closest(".load-saved-btn");
    if (loadBtn) {
      const id = loadBtn.dataset.id;
      const found = readSavedDesigns().find(d => d.id === id);
      if (found?.data) {
        state = normalizeState(found.data);
        renderAll(true);
        recordHistory(true);
        closeSavedDialog();
        showToast("Saved design loaded.");
      }
      return;
    }

    const delBtn = e.target.closest(".delete-saved-btn");
    if (delBtn) {
      const id = delBtn.dataset.id;
      const next = readSavedDesigns().filter(d => d.id !== id);
      writeSavedDesigns(next);
      renderSavedDesignsList();
      showToast("Design deleted.");
    }
  });

  // JSON Preset Import / Export (Pro)
  elements.exportJsonBtn?.addEventListener("click", () => {
    if (!requirePro("JSON Preset Export")) return;
    readControls();
    const payload = {
      app: "Feathoria Studio",
      version: "8.1",
      exportedAt: new Date().toISOString(),
      state: snapshot()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `feathoria-${safeFilename(state.author || state.quote)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("JSON preset exported.");
  });

  elements.importJsonBtn?.addEventListener("click", () => {
    if (!requirePro("JSON Preset Import")) return;
    elements.jsonUploadInput?.click();
  });

  elements.jsonUploadInput?.addEventListener("change", async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const jsonStr = await readFileAsText(file, MAX_JSON_SIZE);
      const parsed = JSON.parse(jsonStr);
      const importedState = parsed && typeof parsed === "object" && parsed.state ? parsed.state : parsed;
      if (!importedState || typeof importedState !== "object") {
        throw new Error("Invalid JSON preset format.");
      }
      state = normalizeState(importedState);
      renderAll(true);
      recordHistory(true);
      showToast("JSON preset imported.");
    } catch (err) {
      console.error(err);
      showToast(err.message || "Could not import JSON preset.");
    } finally {
      e.target.value = "";
    }
  });

  /* ==========================================================================
     10. HIGH-RESOLUTION CANVAS EXPORT & DIRECT CLIPBOARD PNG COPY
     ========================================================================== */

  function getExportDimensions(scaleMultiplier = 2) {
    const baseMap = {
      square: { width: 600, height: 600 },
      portrait: { width: 600, height: 750 },
      story: { width: 540, height: 960 },
      banner: { width: 960, height: 540 }
    };
    const base = baseMap[state.aspect] || baseMap.square;
    return {
      width: Math.round(base.width * scaleMultiplier),
      height: Math.round(base.height * scaleMultiplier),
      baseWidth: base.width
    };
  }

  function loadImageElement(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Image load failed"));
      img.src = src;
    });
  }

  function createFoilCanvasFill(ctx, width, height, foilName, fallbackColor) {
    if (!foilName || foilName === "none") {
      return fallbackColor;
    }
    const grad = ctx.createLinearGradient(0, 0, width, height);
    if (foilName === "gold") {
      grad.addColorStop(0, "#fff4d2");
      grad.addColorStop(0.48, "#e9c98a");
      grad.addColorStop(1, "#c79546");
    } else if (foilName === "rose") {
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.52, "#f7bfd6");
      grad.addColorStop(1, "#d287b8");
    } else if (foilName === "aurora") {
      grad.addColorStop(0, "#d7f9f1");
      grad.addColorStop(0.52, "#b7b5ff");
      grad.addColorStop(1, "#f5b8e8");
    } else if (foilName === "silver") {
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.5, "#dfe5ec");
      grad.addColorStop(1, "#9faab8");
    }
    return grad;
  }

  function wrapLines(ctx, text, maxWidth) {
    const paragraphs = String(text).split("\n");
    const lines = [];

    for (const para of paragraphs) {
      const words = para.split(/\s+/).filter(Boolean);
      if (!words.length) {
        lines.push("");
        continue;
      }
      let current = words[0];
      for (let i = 1; i < words.length; i++) {
        const test = `${current} ${words[i]}`;
        if (ctx.measureText(test).width <= maxWidth) {
          current = test;
        } else {
          lines.push(current);
          current = words[i];
        }
      }
      lines.push(current);
    }
    return lines;
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    const radius = clamp(r, 0, Math.min(w, h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  async function renderDesignToCanvas(scaleMultiplier = 2) {
    readControls();
    const { width, height, baseWidth } = getExportDimensions(scaleMultiplier);
    const previewW = quotePreview.clientWidth || baseWidth;
    const scaleFactor = width / previewW;

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context unavailable.");

    // Outer rounded clip
    const scaledRadius = state.borderRadius * scaleFactor;
    roundedRectPath(ctx, 0, 0, width, height, scaledRadius);
    ctx.clip();

    // Background layer with zoom, pan & color filters
    ctx.save();
    const bgFilterParts = [];
    if (state.filter === "dreamy") bgFilterParts.push("contrast(95%) saturate(122%) brightness(103%)");
    if (state.filter === "warm") bgFilterParts.push("sepia(25%) saturate(125%)");
    if (state.filter === "cool") bgFilterParts.push("hue-rotate(15deg) saturate(110%)");
    if (state.filter === "bw") bgFilterParts.push("grayscale(100%) contrast(105%)");
    if (state.filter === "vintage") bgFilterParts.push("sepia(45%) contrast(92%)");
    if (state.brightness !== 100) bgFilterParts.push(`brightness(${state.brightness}%)`);
    if (state.blur > 0) bgFilterParts.push(`blur(${Math.round(state.blur * scaleFactor)}px)`);
    if (bgFilterParts.length) ctx.filter = bgFilterParts.join(" ");

    const zoom = state.backgroundZoom / 100;
    const drawW = width * zoom;
    const drawH = height * zoom;
    const offsetX = (width - drawW) * (state.backgroundX / 100);
    const offsetY = (height - drawH) * (state.backgroundY / 100);

    if (state.customBackground) {
      const bgImg = await loadImageElement(state.customBackground);
      ctx.drawImage(bgImg, offsetX, offsetY, drawW, drawH);
    } else if (state.useCustomGradient) {
      const rad = ((state.gradAngle - 90) * Math.PI) / 180;
      const cx = width / 2;
      const cy = height / 2;
      const len = Math.hypot(width, height) / 2;
      const grad = ctx.createLinearGradient(
        cx - Math.cos(rad) * len,
        cy - Math.sin(rad) * len,
        cx + Math.cos(rad) * len,
        cy + Math.sin(rad) * len
      );
      grad.addColorStop(0, state.gradColor1);
      if (state.gradMidEnabled) grad.addColorStop(0.5, state.gradColorMid);
      grad.addColorStop(1, state.gradColor2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    } else {
      const stops = BACKGROUND_PALETTES[state.background] || BACKGROUND_PALETTES.bg1;
      const grad = ctx.createLinearGradient(0, 0, width, height);
      if (stops.length === 3) {
        grad.addColorStop(0, stops[0]);
        grad.addColorStop(0.5, stops[1]);
        grad.addColorStop(1, stops[2]);
      } else {
        grad.addColorStop(0, stops[0]);
        grad.addColorStop(1, stops[1]);
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }
    ctx.restore();

    // Dark overlay scrim
    if (state.overlay > 0) {
      ctx.fillStyle = `rgba(0, 0, 0, ${clamp(state.overlay / 100, 0, 1)})`;
      ctx.fillRect(0, 0, width, height);
    }

    // Atmosphere overlays
    if (state.atmosphere === "vignette") {
      const radial = ctx.createRadialGradient(
        width / 2,
        height / 2,
        Math.min(width, height) * 0.24,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.72
      );
      radial.addColorStop(0, "rgba(0, 0, 0, 0)");
      radial.addColorStop(1, "rgba(4, 2, 10, 0.68)");
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);
    } else if (state.atmosphere === "grain") {
      ctx.save();
      ctx.fillStyle = "rgba(255, 255, 255, 0.045)";
      const step = Math.max(6, Math.round(9 * scaleFactor));
      for (let gx = 0; gx < width; gx += step) {
        for (let gy = 0; gy < height; gy += step) {
          if ((gx + gy) % (step * 2) === 0) {
            ctx.fillRect(gx, gy, Math.max(1, scaleFactor * 0.8), Math.max(1, scaleFactor * 0.8));
          }
        }
      }
      ctx.restore();
    } else if (state.atmosphere === "sparkle") {
      ctx.save();
      const stars = [
        [0.18, 0.24, 2.2, "rgba(255, 248, 224, 0.85)"],
        [0.78, 0.19, 2.6, "rgba(247, 226, 181, 0.8)"],
        [0.66, 0.74, 1.8, "rgba(255, 255, 255, 0.75)"],
        [0.26, 0.81, 2.2, "rgba(214, 154, 203, 0.8)"],
        [0.86, 0.62, 1.8, "rgba(255, 248, 224, 0.7)"]
      ];
      for (const [sx, sy, sr, color] of stars) {
        ctx.beginPath();
        ctx.arc(width * sx, height * sy, sr * scaleFactor, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
      ctx.restore();
    }

    // Editorial frame boxes (corner / glass)
    if (state.quoteFrame === "corner" || state.quoteFrame === "glass") {
      ctx.save();
      const insetX = Math.round(width * 0.07);
      const insetY = Math.round(height * 0.09);
      const boxW = width - insetX * 2;
      const boxH = height - insetY * 2;
      if (state.quoteFrame === "glass") {
        roundedRectPath(ctx, insetX, insetY, boxW, boxH, Math.round(16 * scaleFactor));
        ctx.fillStyle = "rgba(18, 14, 30, 0.36)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
        ctx.lineWidth = Math.max(1.5, scaleFactor);
        ctx.stroke();
      } else {
        ctx.strokeStyle = "rgba(233, 201, 138, 0.48)";
        ctx.lineWidth = Math.max(1.5, scaleFactor);
        ctx.strokeRect(insetX, insetY, boxW, boxH);
      }
      ctx.restore();
    }

    // Typography layout
    const padX = Math.round(width * 0.11);
    const padY = Math.round(height * 0.12);
    const maxTextWidth = Math.max(200, width - padX * 2);

    const rawQuote = state.quote.trim() || "Your words will live here...";
    const formattedQuote = state.uppercase ? rawQuote.toUpperCase() : rawQuote;
    const rawAuthor = state.author.trim() ? `— ${state.author.trim()}` : "";
    const formattedAuthor = state.uppercase ? rawAuthor.toUpperCase() : rawAuthor;

    const qSize = Math.round(state.fontSize * scaleFactor);
    const aSize = Math.round(state.authorSize * scaleFactor);
    const qLineHeight = qSize * state.lineHeight;
    const aLineHeight = aSize * 1.4;

    const isCreamAutoDark =
      !state.customBackground &&
      !state.useCustomGradient &&
      state.background === "bg11" &&
      state.textFoil === "none" &&
      state.textColor.toLowerCase() === "#ffffff";
    const effectiveColor = isCreamAutoDark ? "#30251d" : state.textColor;

    const fontStylePrefix = `${state.italic ? "italic " : ""}${state.bold ? "700 " : "400 "}`;
    ctx.font = `${fontStylePrefix}${qSize}px "${state.font}", Georgia, serif`;
    if ("letterSpacing" in ctx) {
      ctx.letterSpacing = `${state.letterSpacing * scaleFactor}px`;
    }

    const quoteLines = wrapLines(ctx, formattedQuote, maxTextWidth);
    const authorLines = formattedAuthor ? wrapLines(ctx, formattedAuthor, maxTextWidth) : [];
    const gapBetween = authorLines.length ? Math.round(22 * scaleFactor) : 0;
    const ornateHeight = state.quoteFrame === "ornate" ? Math.round(qSize * 1.2) : 0;
    const ruleHeight = state.quoteFrame === "rule" ? Math.round(24 * scaleFactor) : 0;

    const totalTextHeight =
      ornateHeight +
      quoteLines.length * qLineHeight +
      gapBetween +
      authorLines.length * aLineHeight +
      ruleHeight;

    let cursorY = Math.max(padY, (height - totalTextHeight) / 2);

    ctx.textAlign = state.textAlign;
    ctx.textBaseline = "top";

    const anchorX =
      state.textAlign === "left"
        ? padX
        : state.textAlign === "right"
          ? width - padX
          : width / 2;

    if (state.quoteFrame === "ornate") {
      ctx.save();
      ctx.font = `400 ${Math.round(qSize * 2.1)}px "Playfair Display", Georgia, serif`;
      ctx.fillStyle = "rgba(233, 201, 138, 0.78)";
      ctx.fillText("“", anchorX, cursorY - Math.round(qSize * 0.45));
      ctx.restore();
      cursorY += ornateHeight;
    }

    const textFill = createFoilCanvasFill(ctx, width, height, state.textFoil, effectiveColor);
    ctx.fillStyle = textFill;
    ctx.font = `${fontStylePrefix}${qSize}px "${state.font}", Georgia, serif`;

    if (state.shadow) {
      ctx.shadowColor = "rgba(0, 0, 0, 0.72)";
      ctx.shadowBlur = Math.round(12 * scaleFactor);
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = Math.round(2 * scaleFactor);
    } else {
      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
    }

    for (const line of quoteLines) {
      ctx.fillText(line, anchorX, cursorY);
      cursorY += qLineHeight;
    }

    if (authorLines.length) {
      cursorY += gapBetween;
      ctx.font = `${fontStylePrefix}${aSize}px "${state.font}", sans-serif`;
      for (const line of authorLines) {
        ctx.fillText(line, anchorX, cursorY);
        cursorY += aLineHeight;
      }
    }

    if (state.quoteFrame === "rule") {
      ctx.save();
      ctx.shadowColor = "transparent";
      const ruleW = Math.round(54 * scaleFactor);
      const ruleX =
        state.textAlign === "left"
          ? padX
          : state.textAlign === "right"
            ? width - padX - ruleW
            : (width - ruleW) / 2;
      ctx.fillStyle = effectiveColor;
      ctx.globalAlpha = 0.45;
      ctx.fillRect(ruleX, cursorY + Math.round(14 * scaleFactor), ruleW, Math.max(1.5, scaleFactor));
      ctx.restore();
    }

    // Reset shadow & letterSpacing
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

    // Brand Badge (bottom-left) & Watermark Text (bottom-right)
    if (state.logo) {
      try {
        const badgeSrc = state.customLogo || "logo.jpg";
        const badgeImg = await loadImageElement(badgeSrc);
        const badgeSize = Math.round(34 * scaleFactor);
        const badgeX = Math.round(15 * scaleFactor);
        const badgeY = height - Math.round(13 * scaleFactor) - badgeSize;
        ctx.save();
        roundedRectPath(ctx, badgeX, badgeY, badgeSize, badgeSize, Math.round(8 * scaleFactor));
        ctx.clip();
        ctx.drawImage(badgeImg, badgeX, badgeY, badgeSize, badgeSize);
        ctx.restore();
      } catch {
        // Ignore if local logo cannot be drawn on tainted origin
      }

      ctx.save();
      ctx.globalAlpha = clamp(state.watermarkOpacity / 100, 0, 1);
      const wmSize = Math.max(12, Math.round(10 * scaleFactor));
      const wmRight = width - Math.round(18 * scaleFactor);
      const wmBottom = height - Math.round(16 * scaleFactor);
      const label = (state.watermarkText || DEFAULTS.watermarkText).trim() || DEFAULTS.watermarkText;
      ctx.font = `500 ${wmSize}px Roboto, sans-serif`;
      if ("letterSpacing" in ctx) ctx.letterSpacing = `${2 * scaleFactor}px`;
      ctx.textAlign = "right";
      ctx.textBaseline = "bottom";
      ctx.fillStyle = "#ffffff";
      ctx.fillText(label, wmRight, wmBottom);
      ctx.restore();
    }

    // Card Border
    if (state.borderStyle && state.borderStyle !== "none") {
      ctx.save();
      const inset = Math.round(14 * scaleFactor);
      const innerR = Math.max(0, scaledRadius - inset);
      if (state.borderStyle === "gold") {
        ctx.strokeStyle = "#e9c98a";
        ctx.lineWidth = Math.max(2, Math.round(2 * scaleFactor));
        roundedRectPath(ctx, inset, inset, width - inset * 2, height - inset * 2, innerR);
        ctx.stroke();
      } else if (state.borderStyle === "double") {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
        ctx.lineWidth = Math.max(1.5, Math.round(1.5 * scaleFactor));
        roundedRectPath(ctx, inset, inset, width - inset * 2, height - inset * 2, innerR);
        ctx.stroke();
        const innerInset = inset + Math.round(4 * scaleFactor);
        roundedRectPath(ctx, innerInset, innerInset, width - innerInset * 2, height - innerInset * 2, Math.max(0, innerR - 4));
        ctx.stroke();
      } else {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.48)";
        ctx.lineWidth = Math.max(1.5, scaleFactor);
        roundedRectPath(ctx, inset, inset, width - inset * 2, height - inset * 2, innerR);
        ctx.stroke();
      }
      ctx.restore();
    }

    return canvas;
  }

  elements.downloadBtn?.addEventListener("click", async () => {
    if (exporting || processingUpload) return;

    const scaleMultiplier = clamp(Number(elements.exportQuality?.value ?? 2), 1, 3);
    if (scaleMultiplier >= 3 && !requirePro("Ultra 3x Export")) return;

    exporting = true;
    elements.downloadBtn.disabled = true;
    setStatus("Rendering high-resolution export...");

    try {
      const canvas = await renderDesignToCanvas(scaleMultiplier);
      const fmt = (elements.exportFormat?.value || "png").toLowerCase();

      const isJpeg = fmt === "jpg" || fmt === "jpeg";
      const mime = isJpeg ? "image/jpeg" : "image/png";
      const ext = isJpeg ? "jpg" : "png";
      const quality = isJpeg ? 0.94 : undefined;

      const blob = await new Promise(resolve => canvas.toBlob(resolve, mime, quality));
      if (!blob) throw new Error("Failed to encode image.");

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `feathoria-${safeFilename(state.author || state.quote)}.${ext}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);

      setStatus(`Exported ${ext.toUpperCase()} (${canvas.width}×${canvas.height}px).`, "success");
      showToast(`Downloaded ${ext.toUpperCase()} image!`);
    } catch (err) {
      console.error(err);
      setStatus(err.message || "Export failed.", "error");
      showToast("Could not export image.");
    } finally {
      exporting = false;
      elements.downloadBtn.disabled = false;
    }
  });

  elements.copyImageBtn?.addEventListener("click", async () => {
    if (exporting || processingUpload) return;
    if (!navigator.clipboard || typeof ClipboardItem === "undefined") {
      showToast("Clipboard image copy is not supported in this browser.");
      return;
    }

    exporting = true;
    elements.copyImageBtn.disabled = true;
    setStatus("Copying PNG to clipboard...");

    try {
      const canvas = await renderDesignToCanvas(2);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("Could not generate PNG blob.");

      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setStatus("PNG copied to clipboard.", "success");
      showToast("Copied PNG to clipboard! 📋");
    } catch (err) {
      console.error(err);
      setStatus("Clipboard copy blocked or unavailable.", "error");
      showToast("Could not copy image to clipboard.");
    } finally {
      exporting = false;
      elements.copyImageBtn.disabled = false;
    }
  });

  /* ==========================================================================
     11. EVENT LISTENERS, PRO GATES, RESET, RANDOMIZER & SHORTCUTS
     ========================================================================== */

  const liveInputIds = [
    "quoteInput",
    "authorInput",
    "fontSelect",
    "fontSize",
    "letterSpacing",
    "lineHeight",
    "textAlign",
    "textColor",
    "authorSize",
    "gradColor1",
    "gradColor2",
    "gradColorMid",
    "gradAngle",
    "backgroundZoom",
    "backgroundX",
    "backgroundY",
    "brightnessRange",
    "blurRange",
    "overlayRange",
    "watermarkOpacity",
    "borderStyle",
    "borderRadius"
  ];

  liveInputIds.forEach(id => {
    const el = elements[id];
    if (!el) return;
    el.addEventListener("input", scheduleRender);
    el.addEventListener("change", () => {
      readControls();
      renderAll(false);
      recordHistory(true);
    });
  });

  // Quick White / Dark text buttons
  elements.whiteTextBtn?.addEventListener("click", () => {
    state.textColor = "#ffffff";
    state.textFoil = "none";
    renderAll(true);
    recordHistory(true);
  });

  elements.darkTextBtn?.addEventListener("click", () => {
    state.textColor = "#1a1426";
    state.textFoil = "none";
    renderAll(true);
    recordHistory(true);
  });

  // Pro-gated selects & inputs
  elements.textFoilSelect?.addEventListener("change", () => {
    const val = elements.textFoilSelect.value;
    if (val !== "none" && !requirePro("Metallic Gradient Foil Text")) {
      elements.textFoilSelect.value = "none";
      return;
    }
    readControls();
    renderAll(false);
    recordHistory(true);
  });

  elements.atmosphereSelect?.addEventListener("change", () => {
    const val = elements.atmosphereSelect.value;
    if (val !== "none" && !requirePro("Atmosphere Overlays")) {
      elements.atmosphereSelect.value = "none";
      return;
    }
    readControls();
    renderAll(false);
    recordHistory(true);
  });

  elements.quoteFrameSelect?.addEventListener("change", () => {
    const val = elements.quoteFrameSelect.value;
    if (val !== "none" && !requirePro("Editorial Framing")) {
      elements.quoteFrameSelect.value = "none";
      return;
    }
    readControls();
    renderAll(false);
    recordHistory(true);
  });

  elements.aspectSelect?.addEventListener("change", () => {
    const val = elements.aspectSelect.value;
    if (!FREE_ASPECTS.includes(val) && !requirePro("Story & Landscape Formats")) {
      elements.aspectSelect.value = state.aspect;
      return;
    }
    readControls();
    renderAll(false);
    recordHistory(true);
  });

  elements.exportQuality?.addEventListener("change", () => {
    if (Number(elements.exportQuality.value) >= 3 && !requirePro("Ultra 3x Resolution Export")) {
      elements.exportQuality.value = "2";
    }
  });

  elements.watermarkText?.addEventListener("input", () => {
    if (!isProUnlocked && elements.watermarkText.value !== DEFAULTS.watermarkText) {
      elements.watermarkText.value = DEFAULTS.watermarkText;
      requirePro("Custom Watermark Text");
      return;
    }
    scheduleRender();
  });

  elements.shadowToggle?.addEventListener("change", () => {
    readControls();
    renderAll(true);
    recordHistory(true);
  });

  elements.logoToggle?.addEventListener("change", () => {
    if (!elements.logoToggle.checked && !requirePro("Hiding Brand Badge")) {
      elements.logoToggle.checked = true;
      return;
    }
    readControls();
    renderAll(true);
    recordHistory(true);
  });

  elements.gradMidToggle?.addEventListener("change", () => {
    if (elements.gradMidToggle.checked && !requirePro("3-Stop Gradient Builder")) {
      elements.gradMidToggle.checked = false;
      return;
    }
    readControls();
    renderAll(true);
    recordHistory(true);
  });

  elements.useCustomGradientBtn?.addEventListener("click", () => {
    if (!requirePro("3-Stop Custom Gradient Builder")) return;
    state.useCustomGradient = !state.useCustomGradient;
    if (state.useCustomGradient) state.customBackground = null;
    state = normalizeState(state);
    renderAll(true);
    recordHistory(true);
    showToast(state.useCustomGradient ? "Custom gradient enabled." : "Switched to preset background.");
  });

  [
    ["boldBtn", "bold"],
    ["italicBtn", "italic"],
    ["uppercaseBtn", "uppercase"]
  ].forEach(([btnKey, prop]) => {
    elements[btnKey]?.addEventListener("click", () => {
      state[prop] = !state[prop];
      safeSetAttribute(elements[btnKey], "aria-pressed", state[prop]);
      renderAll(false);
      recordHistory(true);
    });
  });

  document.querySelectorAll(".background-swatch").forEach(btn => {
    btn.addEventListener("click", () => {
      const bg = btn.dataset.background;
      if (!BACKGROUNDS.includes(bg)) return;
      state.background = bg;
      state.customBackground = null;
      state.useCustomGradient = false;
      renderAll(true);
      recordHistory(true);
    });
  });

  document.querySelectorAll("[data-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      if (!FILTERS.includes(filter)) return;
      state.filter = filter;
      renderAll(false);
      recordHistory(true);
    });
  });

  function resetStudio(keepText = false) {
    uploadToken++;
    const preservedQuote = keepText ? state.quote : "";
    const preservedAuthor = keepText ? state.author : "";
    state = normalizeState({
      ...clone(DEFAULTS),
      quote: preservedQuote,
      author: preservedAuthor
    });
    if (elements.bgUpload) elements.bgUpload.value = "";
    if (elements.customLogoUpload) elements.customLogoUpload.value = "";
    setStatus("");
    renderAll(true);
    recordHistory(true);
    showToast(keepText ? "Styling reset." : "Studio reset to defaults.");
  }

  elements.resetBtn?.addEventListener("click", () => resetStudio(false));
  elements.previewResetBtn?.addEventListener("click", () => resetStudio(true));

  elements.randomBtn?.addEventListener("click", () => {
    const sample = randomItem(QUOTE_VAULT);
    const availableAspects = isProUnlocked ? ASPECTS : FREE_ASPECTS;
    const availableTemplates = isProUnlocked
      ? Object.values(TEMPLATES)
      : [...FREE_TEMPLATES].map(k => TEMPLATES[k]);
    const tpl = randomItem(availableTemplates);

    state = normalizeState({
      ...state,
      ...tpl,
      quote: state.quote.trim() ? state.quote : sample.quote,
      author: state.author.trim() ? state.author : sample.author,
      background: randomItem(BACKGROUNDS),
      filter: randomItem(FILTERS),
      aspect: randomItem(availableAspects),
      customBackground: null,
      useCustomGradient: false
    });

    renderAll(true);
    recordHistory(true);
    showToast("Randomized look applied.");
  });

  elements.inspirationBtn?.addEventListener("click", () => {
    if (!elements.inspirationText) return;
    elements.inspirationText.hidden = false;
    elements.inspirationText.textContent = INSPIRATIONS[inspirationIndex % INSPIRATIONS.length];
    inspirationIndex++;
  });

  document.addEventListener("keydown", e => {
    const tag = document.activeElement?.tagName;
    const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
      if (isTyping) return;
      e.preventDefault();
      if (e.shiftKey) redo();
      else undo();
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "y") {
      if (isTyping) return;
      e.preventDefault();
      redo();
    } else if (e.key === "Escape") {
      closeProDialog();
      closeQuoteLibrary();
      closeSavedDialog();
    }
  });

  /* ==========================================================================
     12. INITIALIZATION
     ========================================================================== */

  initStudioTheme();
  state = normalizeState(DEFAULTS);
  syncProUI();
  renderSavedQuotaHint();
  renderAll(true);
  resetHistory();
});
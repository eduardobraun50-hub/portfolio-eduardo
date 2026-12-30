/**
 * ============================================================
 *  Eduardo Braun — Portfolio
 *  app.js — Central data + all site logic
 * ============================================================
 *
 *  All editable content lives in SITE_DATA below.
 *
 *  HOW TO CHANGE A VIDEO
 *  ─────────────────────
 *  The site shows everything in `videos`, in order. The FIRST one is the
 *  big video at the top; the others sit side by side under the results.
 *
 *  Short ad (file on the site):
 *    previewType: "localVideo", localVideoSrc: "assets/work/videos/x.mp4"
 *  Long VSL (YouTube, unlisted):
 *    previewType: "youtube", youtubeId: the ID after ?v= or /shorts/
 *
 *  Other fields
 *  title       — card title
 *  client      — line under the title (niche, what you did)
 *  proof / proofNote — big number and reason under the top video (optional)
 *  tag         — label shown in the video player
 *  format      — "vertical" (9:16) | "portrait" (3:4) | "landscape" (16:9)
 *  thumbnail   — cover image
 *  thumbZoom   — zooms the cover (1.34 removes YouTube's side bars)
 * ============================================================
 */

const SITE_DATA = {

  // ─── PROFILE ────────────────────────────────────────────────
  profile: {
    fullName: "Eduardo Braun",
    firstName: "Eduardo",
    headline: "Direct Response Video Editor for Ads, VSLs & Marketing Creatives",
    avatar: "assets/profile/eduardo.webp",
  },

  // ─── VIDEOS (first one = big video at the top) ──────────────
  videos: [
    { title: "AI UGC Ad", client: "Zyren Beauty — skincare", tag: "AI UGC", format: "vertical", proof: "6 figures in ad spend", proofNote: "My biggest winner so far. AI UGC ad for Zyren Beauty.", thumbnail: "assets/work/thumbnails/zyren-doctor-hero.jpg", previewType: "youtube", youtubeId: "S5_8YOc9Vk0" },
    { title: "Drama Ad", client: "Zyren Beauty — skincare", tag: "Drama Ad", format: "vertical", thumbnail: "assets/work/thumbnails/zyren-drama.jpg", previewType: "youtube", youtubeId: "UFBa2D3tQdw" },
    { title: "Animated Drama Ad", client: "Zyren Beauty — skincare", tag: "Drama Ad", format: "vertical", thumbnail: "assets/work/thumbnails/zyren-animated-drama.jpg", previewType: "youtube", youtubeId: "EzVzvLTlRgo" },
    { title: "UGC Ad", client: "Zyren Beauty — skincare", tag: "UGC", format: "vertical", thumbnail: "assets/work/thumbnails/zyren-ugc.jpg", previewType: "youtube", youtubeId: "8t8KdmyJ2KI" },
    { title: "Animation Ad", client: "Sabel Life — supplements", tag: "Animation", format: "vertical", thumbnail: "assets/work/thumbnails/sabel-animation.jpg", previewType: "youtube", youtubeId: "c1jgcdxVJs4" },
  ],

  // Not shown on the site. Move a line into `videos` to use it.
  spareVideos: [
    { title: "Drama Ad", client: "Story-driven ad", tag: "Drama Ad", format: "vertical", thumbnail: "https://i.ytimg.com/vi/pLh5uP4d8d0/hq720.jpg", thumbZoom: 1.34, previewType: "youtube", youtubeId: "pLh5uP4d8d0" },
    { title: "Animated Drama Ad", client: "Story-driven ad", tag: "Drama Ad", format: "vertical", thumbnail: "https://i.ytimg.com/vi/HjJd-Byl61A/hq720.jpg", thumbZoom: 1.34, previewType: "youtube", youtubeId: "HjJd-Byl61A" },
    { title: "AI UGC #1", client: "AI creator ad", tag: "AI UGC", format: "vertical", thumbnail: "https://i.ytimg.com/vi/MHBEMjtmBiE/oar2.jpg", previewType: "youtube", youtubeId: "MHBEMjtmBiE" },
    { title: "Lead VSL — Veteran Testimonial", client: "AI Avatar / Testimonials", tag: "Lead VSL", format: "vertical", thumbnail: "https://i.ytimg.com/vi/RucrTf8JC9U/hq720.jpg", thumbZoom: 1.34, previewType: "youtube", youtubeId: "RucrTf8JC9U" },
    { title: "Animation Ad #1", client: "AI animation", tag: "Animation", format: "vertical", thumbnail: "https://i.ytimg.com/vi/rkDJDk93MDw/oar2.jpg", previewType: "youtube", youtubeId: "rkDJDk93MDw" },
    { title: "Animation Ad #2", client: "AI animation", tag: "Animation", format: "vertical", thumbnail: "https://i.ytimg.com/vi/Q6Mo8Y_OxYI/oar2.jpg", previewType: "youtube", youtubeId: "Q6Mo8Y_OxYI" },
    { title: "Lead VSL — AI Avatar", client: "AI Avatar / Testimonials", tag: "Lead VSL", format: "portrait", thumbnail: "assets/work/thumbnails/8.png", previewType: "youtube", youtubeId: "9TOk0CJXojA" },
    { title: "AI Avatar VSL", client: "AI Avatar / Testimonials", tag: "VSL", format: "portrait", thumbnail: "assets/work/thumbnails/1.png", previewType: "youtube", youtubeId: "PQQtCBS6FEM" },
    { title: "Jejum 2.0", client: "MeuFluxo / Lucas Mallmann", tag: "VSL", format: "portrait", thumbnail: "assets/work/thumbnails/5.png", previewType: "youtube", youtubeId: "g15-es1pPw0" },
    { title: "Fator da Atração", client: "Luz da Serra / Bruno Gimenes", tag: "VSL", format: "landscape", thumbnail: "assets/work/thumbnails/9.png", previewType: "youtube", youtubeId: "kJ1WUbt08gA" },
    // Taken down by YouTube (MTJ_jPpoYxE / md13ny-MOHo), cover kept:
    { title: "Bariatric Seed Trick VSL", client: "Weight loss / DTC", tag: "VSL", format: "vertical", thumbnail: "assets/work/thumbnails/vsl-1102-hook.jpg", previewType: "youtube", youtubeId: "" },
  ],

  // Quiet links under the videos
  moreWork: [
    { title: "Full-length VSLs", url: "https://drive.google.com/drive/u/0/folders/1zi2sdNGSMrVp-bRXNB59ATZntX6hjyXv" },
    { title: "Animation ads", url: "https://drive.google.com/drive/u/0/folders/1WJsl_d5pKzaDX1jNX8w9hhg8nXhMfEuI" },
  ],

  // ─── AD RESULTS ─────────────────────────────────────────────
  // One box split in two: client, result, one short line, screenshot (click enlarges).
  // Exact client numbers, names and dates stay private, here and in the screenshots.
  results: [
    {
      client: "Zyren Beauty",
      figure: "6 figures",
      text: "in ad spend on a single ad",
      thumb: "assets/proof/zyren-winners.jpg",
      screenshot: "assets/proof/zyren-winners.jpg",
      screenshotAlt: "Zyren Beauty tracker with Eduardo's winning ads, exact ad spend hidden",
    },
    {
      client: "Sabel Life",
      figure: "Big winners",
      text: "most of the team’s wins in one month",
      thumb: "assets/proof/sabel-list-preview.jpg",
      screenshot: "assets/proof/sabel-list.jpg",
      screenshotAlt: "Full list of Sabel Life winning ads in one month, with Eduardo's highlighted",
    },
  ],

  // ─── CLIENTS ────────────────────────────────────────────────
  clients: [
    { name: "Zyren Beauty",  niche: "Skincare — rising brand",          url: "https://zyrenofficial.com", image: "assets/clients/zyren.webp" },
    { name: "Sabel Life",    niche: "Gut health supplements",           url: "https://sabellife.com", image: "assets/clients/sabel.webp" },
    { name: "COREX",         niche: "Mystery puzzle books",             url: "https://corexbooks.com", image: "", initials: "CX" },
    { name: "MeuFluxo",      niche: "Health-related courses",           url: "https://www.instagram.com/meufluxo/", image: "assets/clients/meufluxo.jpg" },
    { name: "Projeto P&S",   niche: "Diabetes, prostate, weight loss",  url: "", image: "", initials: "P&S" },
    { name: "Luz da Serra",  niche: "Spirituality & holistic",          url: "https://www.instagram.com/luzdaserraoficial/", image: "assets/clients/luzdaserra.jpg" },
  ],

  // ─── CONTACT ────────────────────────────────────────────────
  contact: {
    email: "eduardobraun50@gmail.com",
    discord: "eduardozbraun",
    whatsapp: "5554984473403",            // country code + number, digits only
    whatsappDisplay: "+55 54 98447-3403",
    whatsappMessage: "Hi Eduardo! I saw your portfolio and I'd like to talk about a video project.",   // pre-filled text
  },

  // ─── SERVICES (pills) ───────────────────────────
  services: {
    video: ["VSLs", "Lead VSLs", "Ad Creatives", "Short-Form Ads", "Drama Ads"],
    ai:    ["AI UGC", "AI Avatars", "AI Lip Sync", "AI Voiceovers", "AI Animation"],
  },
};

// ================================================================
//  SITE LOGIC — no need to edit below for content updates
// ================================================================

function getInitials(name) {
  return name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
}

function hasPreview(p) {
  switch (p.previewType) {
    case "youtube":    return Boolean(p.youtubeId);
    case "vturb":      return Boolean(p.vturbEmbedCode);
    case "localVideo": return Boolean(p.localVideoSrc);
    case "image":      return Boolean(p.imageSrc);
    case "external":   return Boolean(p.externalUrl);
    default:           return false;
  }
}

// ─── HERO ────────────────────────────────────────────────────

function renderHero() {
  const { fullName, headline, avatar } = SITE_DATA.profile;
  document.getElementById("site-logo").textContent = fullName;
  document.getElementById("hero-name").textContent = SITE_DATA.profile.firstName || fullName;
  document.getElementById("hero-headline").textContent = headline;

  const avatarEl = document.getElementById("hero-avatar");
  avatarEl.innerHTML = avatar
    ? `<img src="${avatar}" alt="${fullName}" class="avatar-img" />`
    : `<span class="avatar-initials">${getInitials(fullName)}</span>`;
}

function renderServices() {
  const strip = document.getElementById("services-strip");
  if (!strip) return;
  const group = (title, items) => {
    const g = document.createElement("div");
    g.className = "services-group";
    g.innerHTML = `<span class="services-group-label">${title}</span>
      <div class="services-pills">${items.map(t => `<span class="service-pill">${t}</span>`).join("")}</div>`;
    strip.appendChild(g);
  };
  group("Video Editing", SITE_DATA.services.video);
  group("AI Production", SITE_DATA.services.ai);
}

// ─── VIDEOS ──────────────────────────────────────────────────

function renderWork() {
  const [lead, ...rest] = SITE_DATA.videos;
  if (lead) document.getElementById("hero-video").appendChild(createProjectCard(lead, 0, "eager"));

  const grid = document.getElementById("work-grid");
  rest.forEach((p, i) => grid.appendChild(createProjectCard(p, i + 1)));

  const more = document.getElementById("work-more");
  const links = SITE_DATA.moreWork.filter(m => m.url);
  more.hidden = !links.length;
  more.innerHTML = "<span>Want to see more?</span>" + links.map(m =>
    `<a class="text-link" href="${m.url}" target="_blank" rel="noopener noreferrer">${m.title} ${EXT_SVG}</a>`).join("");
}

const PLAY_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="white" aria-hidden="true"><polygon points="8,5 20,12 8,19"/></svg>`;

function createProjectCard(project, index, loading = "lazy") {
  const ready = hasPreview(project);
  const card = document.createElement(ready ? "button" : "div");
  card.className = `project-card format-${project.format}` + (ready ? " is-clickable" : "");
  if (ready) {
    card.type = "button";
    card.setAttribute("aria-label", `Play ${project.title}`);
    card.addEventListener("click", () => openModal(index));
  }
  card.style.textAlign = "left";
  card.style.width = "100%";

  const placeholder = `
    <div class="card-thumb-placeholder" style="${project.thumbnail ? "display:none;" : ""}">
      <svg class="thumb-play-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="23" stroke="rgba(192,130,64,0.25)" stroke-width="1.5"/>
        <polygon points="20,16 34,24 20,32" fill="rgba(192,130,64,0.4)"/>
      </svg>
      ${ready ? "" : "<span>Coming soon</span>"}
    </div>`;

  const img = project.thumbnail
    ? `<img src="${project.thumbnail}" alt="${project.title}" class="card-thumb-img" loading="${loading}" style="--z:${project.thumbZoom || 1}"
         onerror="if(this.dataset.fb){this.style.display='none';this.nextElementSibling.style.display='flex';}else{this.dataset.fb=1;this.src=${project.youtubeId ? `'https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg'` : "''"};}" />`
    : "";

  card.innerHTML = `
    <div class="card-thumb">
      ${img}${placeholder}
      ${ready ? `<div class="card-thumb-overlay"><span class="card-play">${PLAY_SVG}</span></div>` : ""}
      ${!ready && project.thumbnail ? `<span class="card-soon">Coming soon</span>` : ""}
    </div>
    <div class="card-body">
      ${project.proof
        ? `<h3 class="card-proof">${project.proof}</h3><p class="card-client">${project.proofNote || ""}</p>`
        : `<h3 class="card-title">${project.title}</h3>${project.client ? `<p class="card-client">${project.client}</p>` : ""}`}
    </div>`;
  return card;
}

// ─── CLIENTS ─────────────────────────────────────────────────

const EXT_SVG = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function renderClients() {
  const track = document.getElementById("clients-track");
  if (!track) return;

  SITE_DATA.clients.forEach(client => {
    const isLink = Boolean(client.url);
    const card = document.createElement(isLink ? "a" : "div");
    card.className = "client-card" + (isLink ? " client-card--link" : "");
    if (isLink) { card.href = client.url; card.target = "_blank"; card.rel = "noopener noreferrer"; }

    const initials = client.initials || getInitials(client.name);
    const imageHtml = client.image
      ? `<img src="${client.image}" alt="${client.name}" class="client-logo" loading="lazy"
           onerror="this.outerHTML='<span class=&quot;client-initials&quot;>${initials.replace("&", "&amp;amp;")}</span>'" />`
      : `<span class="client-initials">${initials.replace("&", "&amp;")}</span>`;

    card.innerHTML = `
      <div class="client-image-wrap">${imageHtml}</div>
      <div class="client-info">
        <span class="client-name">${client.name}${isLink ? EXT_SVG : ""}</span>
        <span class="client-niche">${client.niche}</span>
      </div>`;
    track.appendChild(card);
  });
}

// ─── RENDER: CONTACT ────────────────────────────────────────────

function renderContact() {
  const emailText = document.getElementById("contact-email-text");
  const discordText = document.getElementById("contact-discord-text");
  
  if (emailText) {
    const [user, domain] = SITE_DATA.contact.email.split("@");
    // <wbr> lets narrow screens break the address before the "@"
    emailText.replaceChildren(user, document.createElement("wbr"), `@${domain}`);
    emailText.href = `mailto:${SITE_DATA.contact.email}`;
  }
  if (discordText) discordText.textContent = SITE_DATA.contact.discord;

  const waText = document.getElementById("contact-whatsapp-text");
  const waLink = document.getElementById("contact-whatsapp-link");
  if (waText) waText.textContent = SITE_DATA.contact.whatsappDisplay;
  const waUrl = `https://wa.me/${SITE_DATA.contact.whatsapp}?text=${encodeURIComponent(SITE_DATA.contact.whatsappMessage)}`;
  if (waLink) waLink.href = waUrl;
  ["hero-cta", "header-cta"].forEach(id => { document.getElementById(id).href = waUrl; });

  const setupCopy = (btnId, textToCopy) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    
    btn.addEventListener("click", () => {
      navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = btn.textContent;
        btn.textContent = "Copied";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = originalText;
          btn.classList.remove("copied");
        }, 2000);
      });
    });
  };

  setupCopy("contact-email-copy", SITE_DATA.contact.email);
  setupCopy("contact-discord-copy", SITE_DATA.contact.discord);
}

// ─── RENDER: AD RESULTS ─────────────────────────────────────────

function renderResults() {
  const list = document.getElementById("results-list");
  SITE_DATA.results.forEach(r => {
    const block = document.createElement("article");
    block.className = "result";
    block.innerHTML = `
      <h3 class="result-client">${r.client}</h3>
      <p class="result-figure">${r.figure}</p>
      <p class="result-text">${r.text}</p>
      <button type="button" class="result-shot" aria-label="Click to enlarge the ${r.client} screenshot">
        <img src="${r.thumb}" alt="${r.screenshotAlt}" loading="lazy" />
        <span>Click to enlarge</span>
      </button>`;
    block.querySelector("button").addEventListener("click", () =>
      openProofImage({ imageSrc: r.screenshot, label: r.screenshotAlt }));
    list.appendChild(block);
  });
}

// Move keyboard focus into a dialog when it opens and back when it closes
let lastFocused = null;
function focusDialog(closeBtnId) {
  lastFocused = document.activeElement;
  setTimeout(() => document.getElementById(closeBtnId)?.focus({ preventScroll: true }), 60);
}
function restoreFocus() {
  lastFocused?.focus({ preventScroll: true });
  lastFocused = null;
}

function openProofImage(proof) {
  const overlay = document.getElementById("proof-modal-overlay");
  const img = document.getElementById("proof-modal-img");
  if (!overlay || !img) return;
  img.src = proof.imageSrc;
  img.alt = proof.label;
  overlay.classList.add("is-open");
  document.getElementById("proof-modal-scroll").scrollLeft = 0;
  focusDialog("proof-modal-close");
  document.body.style.overflow = "hidden";
}

function initProofModal() {
  const overlay = document.getElementById("proof-modal-overlay");
  const close = () => {
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
    restoreFocus();
  };
  document.getElementById("proof-modal-close").addEventListener("click", close);
  overlay.addEventListener("click", e => { if (e.target === overlay) close(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && overlay.classList.contains("is-open")) close();
  });
}

// ─── YOUTUBE PLAYER (with automatic fallback) ────────────────────
// Uses the official IFrame API so that if YouTube refuses to play inside the site
// (error 153/150/101 etc.), the modal swaps to a "Watch on YouTube" card instead of an error screen.

let ytApiPromise = null;
function loadYouTubeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise(resolve => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { if (prev) prev(); resolve(); };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.onerror = () => resolve();          // API blocked → plain iframe below still works
    document.head.appendChild(tag);
  });
  return ytApiPromise;
}

function showYouTubeFallback(player, project) {
  player.innerHTML = `<div class="modal-placeholder"><p>This preview couldn't load right now.</p>
    <p style="font-size:0.85rem;opacity:0.6;margin-top:0.5rem;">Please try again in a moment.</p></div>`;
}

function renderYouTube(player, project, watchUrl) {
  const holder = document.createElement("div");
  holder.className = "modal-iframe";
  holder.id = "yt-holder-" + Date.now();
  player.appendChild(holder);


  loadYouTubeApi().then(() => {
    if (!document.getElementById(holder.id)) return;          // modal closed meanwhile
    if (window.YT && window.YT.Player) {
      new window.YT.Player(holder.id, {
        videoId: project.youtubeId,
        width: "100%",
        height: "100%",
        host: "https://www.youtube.com",
        playerVars: { autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1, origin: location.origin },
        events: { onError: () => showYouTubeFallback(player, project) },
      });
    } else {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0&playsinline=1`;
      iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      iframe.className = "modal-iframe";
      holder.replaceWith(iframe);
    }
  });
}

let modalOpen = false;

function openModal(projectIndex) {
  const project = SITE_DATA.videos[projectIndex];
  if (!project) return;

  const overlay = document.getElementById("modal-overlay");
  const content = document.getElementById("modal-content");
  const player = document.getElementById("modal-player");

  if (!overlay || !content || !player) return;

  // Clear previous content
  player.innerHTML = "";
  const ytLink = document.getElementById("modal-yt-link");
  if (ytLink) ytLink.hidden = true;

  // Reset all format classes, then apply the correct one
  content.classList.remove("modal-content--vertical", "modal-content--portrait");
  if (project.format === "vertical") {
    content.classList.add("modal-content--vertical");
  } else if (project.format === "portrait") {
    content.classList.add("modal-content--portrait");
  }

  // Build player content
  if (project.previewType === "youtube" && project.youtubeId) {
    const watchUrl = `https://www.youtube.com/watch?v=${project.youtubeId}`;
    // YouTube only plays embeds on a real website (Vercel, Netlify, localhost…).
    // Opened straight from disk (file://) it would show error 153, so explain instead.
    if (!/^https?:$/.test(location.protocol)) {
      player.innerHTML = `<div class="modal-placeholder"><p>The video preview plays here once the site is online.</p>
        <p style="font-size:0.85rem;opacity:0.6;margin-top:0.5rem;">(YouTube blocks embeds on pages opened directly from your computer.)</p></div>`;
    } else {
      renderYouTube(player, project, watchUrl);
    }

  } else if (project.previewType === "vturb" && project.vturbEmbedCode) {
    // Inject VTurb embed code only when modal opens
    const wrapper = document.createElement("div");
    wrapper.className = "modal-vturb-wrap";
    wrapper.innerHTML = project.vturbEmbedCode;
    player.appendChild(wrapper);
    // Execute any scripts inside the embed code
    wrapper.querySelectorAll("script").forEach(oldScript => {
      const newScript = document.createElement("script");
      Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
      newScript.textContent = oldScript.textContent;
      oldScript.parentNode.replaceChild(newScript, oldScript);
    });

  } else if (project.previewType === "localVideo" && project.localVideoSrc) {
    const video = document.createElement("video");
    video.src = project.localVideoSrc;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    if (project.thumbnail) video.poster = project.thumbnail;
    video.className = "modal-video";
    player.appendChild(video);

  } else if (project.previewType === "image" && project.imageSrc) {
    const img = document.createElement("img");
    img.src = project.imageSrc;
    img.alt = project.title;
    img.className = "modal-image";
    player.appendChild(img);

  } else if (project.previewType === "external" && project.externalUrl) {
    window.open(project.externalUrl, "_blank", "noopener,noreferrer");
    return;

  } else {
    // Placeholder: no valid embed configured yet
    player.innerHTML = `
      <div class="modal-placeholder">
        <p>Preview not configured yet.</p>
        <p style="font-size:0.85rem;opacity:0.5;margin-top:0.5rem;">
          Add a YouTube ID, VTurb embed, or local video file in app.js to enable this preview.
        </p>
      </div>`;
  }

  // Modal title
  const titleEl = document.getElementById("modal-title");
  if (titleEl) titleEl.textContent = project.title;

  const tagEl = document.getElementById("modal-tag");
  if (tagEl) tagEl.textContent = project.tag || "";

  overlay.classList.add("is-open");
  document.body.style.overflow = "hidden";
  modalOpen = true;
  focusDialog("modal-close");
}

function closeModal() {
  const overlay = document.getElementById("modal-overlay");
  const player = document.getElementById("modal-player");

  if (!overlay) return;

  overlay.classList.remove("is-open");
  document.body.style.overflow = "";
  modalOpen = false;
  restoreFocus();

  // Stop & unload all media
  setTimeout(() => {
    if (player) player.innerHTML = "";
  }, 300);
}

function initModal() {
  const overlay = document.getElementById("modal-overlay");
  const closeBtn = document.getElementById("modal-close");
  const content = document.getElementById("modal-content");

  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOpen) closeModal();
  });
}

// ─── STICKY HEADER ──────────────────────────────────────────────

function initStickyHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }, { passive: true });
}

// The header button shows up once the hero button has scrolled away
function initHeaderCta() {
  const btn = document.getElementById("header-cta");
  new IntersectionObserver(([e]) => btn.classList.toggle("is-shown", !e.isIntersecting))
    .observe(document.getElementById("hero-cta"));
}

// ─── SMOOTH SCROLL ──────────────────────────────────────────────

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", (e) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const headerH = document.getElementById("site-header")?.offsetHeight || 60;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 12;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
}

// ─── MOBILE NAV TOGGLE ──────────────────────────────────────────

function initMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", isOpen);
    toggle.classList.toggle("is-active", isOpen);
  });

  // Close on link click
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", false);
      toggle.classList.remove("is-active");
    });
  });
}

// ─── INIT ────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  renderHero();
  renderServices();
  renderWork();
  renderResults();
  renderClients();
  renderContact();
  initModal();
  initProofModal();
  initStickyHeader();
  initHeaderCta();
  initSmoothScroll();
  initMobileNav();
  const y = document.getElementById("footer-year");
  if (y) y.textContent = new Date().getFullYear();
});

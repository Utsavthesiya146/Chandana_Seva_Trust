import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import App from '../src/App';
import { GALLERY_ITEMS, LEGAL_POLICIES, TRUST_INFO } from '../src/data/trustData';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const EXPORT_ROOT = path.join(ROOT_DIR, 'exports');
const HTML_EXPORT_DIR = path.join(EXPORT_ROOT, 'website-html');
const SOURCE_EXPORT_DIR = path.join(EXPORT_ROOT, 'source-project');
const ZIP_OUTPUT_PATH = path.join(EXPORT_ROOT, 'chandana-seva-trust-website.zip');

function ensureCleanDir(dir: string) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function copyFilteredSource(src: string, dest: string) {
  const skipNames = new Set([
    'node_modules',
    'dist',
    'exports',
    '.git',
    '.playwright-cli',
    'image_bc5bbdb1.png',
  ]);
  const allowedDotFiles = new Set(['.env.example', '.gitignore']);
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (skipNames.has(entry.name)) continue;
    if (entry.name.startsWith('.') && !allowedDotFiles.has(entry.name)) continue;
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyFilteredSource(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildStaticHtmlDocument(appMarkup: string): string {
  const tax80gPanel = `
    <div id="static-panel-tax80g" hidden class="space-y-5">
      <div class="flex items-start gap-3 p-4 rounded-xl bg-[#EFF5EC] border border-[#D4DFCE]">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-[#14532D] shrink-0 mt-0.5"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
        <div>
          <h3 class="font-display text-lg font-semibold text-[#0E1E14]">Section 80G &amp; 12A Tax Exemption Guidance</h3>
          <p class="text-sm text-[#45564A] mt-1 leading-relaxed">
            Eligible contributions to ${escapeHtml(TRUST_INFO.name)} qualify for statutory tax deductions under Section 80G of the Indian Income Tax Act, subject to valid PAN verification and official Trust receipt issuance.
          </p>
        </div>
      </div>
      <dl class="divide-y divide-[#ECE6DA] border border-[#DED6C8] rounded-xl bg-[#FAF8F3]/60">
        <div class="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
          <dt class="text-xs uppercase tracking-wider text-[#45564A]">Trust Account Name</dt>
          <dd class="text-sm font-semibold text-[#0E1E14]">${escapeHtml(TRUST_INFO.bank.accountName)}</dd>
        </div>
        <div class="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
          <dt class="text-xs uppercase tracking-wider text-[#45564A]">Primary Banking Partner</dt>
          <dd class="text-sm font-medium text-[#0E1E14]">${escapeHtml(TRUST_INFO.bank.bankName)}</dd>
        </div>
        <div class="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
          <dt class="text-xs uppercase tracking-wider text-[#45564A]">Official UPI VPA</dt>
          <dd class="font-mono text-sm font-medium text-[#14532D] break-all">${escapeHtml(TRUST_INFO.bank.upiId)}</dd>
        </div>
        <div class="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
          <dt class="text-xs uppercase tracking-wider text-[#45564A]">Tax Exemption Status</dt>
          <dd class="text-sm font-medium text-[#0E1E14]">Section 80G &amp; 12A Eligible (upon receipt verification)</dd>
        </div>
      </dl>
      <div class="pt-4 border-t border-[#ECE6DA] flex flex-wrap items-center justify-between gap-3">
        <p class="text-xs text-[#45564A] leading-relaxed max-w-md">
          Donors claiming Section 80G deduction must provide their full legal name and 10-character PAN while requesting a receipt.
        </p>
        <button type="button" data-switch-donate="receipt" class="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#14532D] hover:bg-[#0B2917] text-white text-xs font-semibold transition-colors whitespace-nowrap">
          Go to Receipt Form
        </button>
      </div>
    </div>
  `;

  const receiptPanel = `
    <form id="static-panel-receipt" hidden novalidate class="space-y-4">
      <div>
        <h3 class="font-display text-2xl font-semibold text-[#0E1E14]">Request Official 80G Donation Receipt</h3>
        <p class="text-sm text-[#45564A] mt-1">Share your UTR reference below after donating so the Trust can issue your receipt.</p>
      </div>
      <div id="receipt-status" role="status" hidden class="p-4 rounded-xl border text-sm"></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label for="receipt-donor-name" class="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5">Donor Full Name *</label>
          <input id="receipt-donor-name" type="text" placeholder="e.g. Suresh Kulkarni" class="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm text-[#0E1E14]" />
          <p data-error-for="donorName" class="text-xs text-red-700 mt-1" hidden></p>
        </div>
        <div>
          <label for="receipt-email" class="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5">Email for Receipt *</label>
          <input id="receipt-email" type="email" placeholder="you@example.com" class="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm text-[#0E1E14]" />
          <p data-error-for="email" class="text-xs text-red-700 mt-1" hidden></p>
        </div>
        <div>
          <label for="receipt-phone" class="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5">Mobile Number *</label>
          <input id="receipt-phone" type="tel" placeholder="9739343808" class="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm text-[#0E1E14]" />
          <p data-error-for="phone" class="text-xs text-red-700 mt-1" hidden></p>
        </div>
        <div>
          <label for="receipt-amount" class="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5">Amount (INR) *</label>
          <input id="receipt-amount" type="number" min="100" value="1500" class="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm font-mono tabular-nums text-[#0E1E14]" />
          <p data-error-for="amount" class="text-xs text-red-700 mt-1" hidden></p>
        </div>
        <div>
          <label for="receipt-utr" class="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5">UPI UTR / Transaction Ref *</label>
          <input id="receipt-utr" type="text" placeholder="e.g. 412345678901" class="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm font-mono text-[#0E1E14]" />
          <p data-error-for="transactionRef" class="text-xs text-red-700 mt-1" hidden></p>
        </div>
        <div>
          <label for="receipt-pan" class="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5">Donor PAN (for 80G)</label>
          <input id="receipt-pan" type="text" maxlength="10" placeholder="ABCDE1234F" class="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm font-mono uppercase text-[#0E1E14]" />
          <p data-error-for="panNumber" class="text-xs text-red-700 mt-1" hidden></p>
        </div>
      </div>
      <button type="submit" class="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#14532D] hover:bg-[#0B2917] text-white text-sm font-semibold transition-colors min-h-[44px]">
        Submit 80G Receipt Request
      </button>
    </form>
  `;

  const modalsMarkup = `
    <div id="static-qr-modal" role="dialog" aria-modal="true" aria-label="Official ICICI Bank UPI QR Code" hidden class="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl max-w-md w-full overflow-hidden border border-[#DED6C8] shadow-2xl" data-modal-card>
        <div class="flex items-center justify-between px-5 py-4 border-b border-[#ECE6DA]">
          <div>
            <p class="text-xs uppercase tracking-wider font-semibold text-[#B91C1C]">${escapeHtml(TRUST_INFO.bank.bankName)}</p>
            <h3 class="font-display text-lg font-semibold text-[#0E1E14]">${escapeHtml(TRUST_INFO.name)} · ${escapeHtml(TRUST_INFO.bank.accountName)}</h3>
          </div>
          <button type="button" data-close-modal="static-qr-modal" aria-label="Close QR code modal" class="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#DED6C8] hover:bg-[#FAF8F3]">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <div class="p-6 bg-[#FAF8F3] flex flex-col items-center">
          <div class="bg-white p-3 rounded-xl border border-[#DED6C8] shadow-xs">
            <img src="./assets/aistudio/chandana_seva_trust_verified_qr_5a49e5b5.png" alt="Verified ICICI Bank UPI QR Code for M/S. Chandana Seva Trust" class="max-h-[58vh] w-auto object-contain" />
          </div>
          <code class="mt-4 font-mono text-xs sm:text-sm text-[#14532D] bg-white px-3.5 py-2 rounded-lg border border-[#D4DFCE]">${escapeHtml(TRUST_INFO.bank.upiId)}</code>
        </div>
      </div>
    </div>

    <div id="static-gallery-modal" role="dialog" aria-modal="true" aria-label="Media Viewer" hidden class="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div class="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden border border-[#DED6C8] shadow-2xl" data-modal-card>
        <div class="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#ECE6DA]">
          <div>
            <p id="gallery-modal-meta" class="text-xs uppercase tracking-wider text-[#45564A]"></p>
            <h3 id="gallery-modal-title" class="font-display text-lg sm:text-xl font-semibold text-[#0E1E14]"></h3>
          </div>
          <button type="button" data-close-modal="static-gallery-modal" aria-label="Close media viewer" class="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DED6C8] text-[#0E1E14] hover:bg-[#FAF8F3]">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <div id="gallery-modal-stage" class="bg-[#071E11] flex items-center justify-center max-h-[70vh]"></div>
        <div class="px-5 py-4 bg-[#FAF8F3] border-t border-[#ECE6DA]">
          <p id="gallery-modal-caption" class="text-sm text-[#45564A]"></p>
        </div>
      </div>
    </div>

    <div id="static-policy-modal" role="dialog" aria-modal="true" aria-label="Policy Details" hidden class="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div class="bg-white text-[#0F2015] rounded-2xl max-w-xl w-full border border-[#D5E3D0] shadow-2xl overflow-hidden" data-modal-card>
        <div class="flex items-center justify-between px-6 py-4 border-b border-[#D5E3D0]">
          <div>
            <p id="policy-modal-updated" class="text-xs uppercase tracking-wider text-[#425447]"></p>
            <h3 id="policy-modal-title" class="font-display text-xl font-bold text-[#0F2015]"></h3>
          </div>
          <button type="button" data-close-modal="static-policy-modal" aria-label="Close policy dialog" class="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#D5E3D0] hover:bg-[#E9F2E5]">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <div id="policy-modal-body" class="p-6 space-y-4 text-sm text-[#425447] leading-relaxed max-h-[65vh] overflow-y-auto"></div>
      </div>
    </div>
  `;

  let html = appMarkup
    .replaceAll('/assets/aistudio/', './assets/aistudio/')
    .replaceAll('/src/assets/images/', './assets/images/')
    .replaceAll('opacity-0 translate-y-3', 'opacity-100 translate-y-0')
    .replace(/<a[^>]*data-live-export-only="true"[^>]*>.*?<\/a>/gs, '');

  // Inject the 80G & Receipt tab panels right after the UPI Quick Pay panel block
  const donateTabsMarker = 'aria-label="Contribution options and tax details"';
  const markerIdx = html.indexOf(donateTabsMarker);
  if (markerIdx !== -1) {
    const upiHeadingMarker = '<h3 class="font-display text-2xl font-semibold text-[#0E1E14] mb-2">Choose a contribution tier or custom amount</h3>';
    const upiIdx = html.indexOf(upiHeadingMarker, markerIdx);
    if (upiIdx !== -1) {
      const panelOpenDivIdx = html.lastIndexOf('<div>', upiIdx);
      if (panelOpenDivIdx !== -1) {
        html =
          html.slice(0, panelOpenDivIdx) +
          '<div id="static-panel-upi">' +
          html.slice(panelOpenDivIdx + '<div>'.length);
      }
    }
  }

  // Insert tax80g + receipt panels right before the closing of the right Donate column
  const upiButtonsCtaMarker = 'Already Paid? Request 80G Receipt</button></div>';
  if (html.includes(upiButtonsCtaMarker)) {
    html = html.replace(
      upiButtonsCtaMarker,
      `${upiButtonsCtaMarker}${tax80gPanel}${receiptPanel}`
    );
    // Wrap the UPI bottom button bar with data-donate-upi-footer so JS can hide/show it when switching tabs
    html = html.replace(
      '<div class="pt-5 mt-5 border-t border-[#ECE6DA] flex flex-wrap sm:flex-nowrap items-center gap-3">',
      '<div id="static-panel-upi-footer" class="pt-5 mt-5 border-t border-[#ECE6DA] flex flex-wrap sm:flex-nowrap items-center gap-3">'
    );
  }

  // Append modals before closing root wrapper
  html = `${html}${modalsMarkup}`;

  const serializedGallery = JSON.stringify(
    GALLERY_ITEMS.map((item) => ({
      ...item,
      src: item.src.replace('/assets/aistudio/', './assets/aistudio/'),
      poster: item.poster?.replace('/assets/aistudio/', './assets/aistudio/'),
    }))
  );
  const serializedPolicies = JSON.stringify(LEGAL_POLICIES);

  return `<!doctype html>
<html lang="en" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Chandana Seva Trust | Rural Education, Relief &amp; Community Welfare — Chikkamagaluru</title>
    <meta name="description" content="Chandana Seva Trust, an initiative by Akash HC in Chikkamagaluru, Karnataka, dedicated to rural school support, winter sweater &amp; uniform drives, food kits, and 80G transparent community service." />
    <meta name="keywords" content="Chandana Seva Trust, Akash HC, NGO Chikkamagaluru, Chikmagalur charity trust, school sweater distribution, 80G tax exemption NGO Karnataka, UPI donation Chandana Seva Trust" />
    <meta property="og:title" content="Chandana Seva Trust | Rural Education, Relief &amp; Community Welfare" />
    <meta property="og:description" content="Supporting government primary schools, families, and community welfare across Chikkamagaluru through transparent, grassroots action." />
    <meta property="og:type" content="website" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body class="bg-[#FAF8F3] text-[#0E1E14] antialiased selection:bg-[#14532D]/15 selection:text-[#14532D]">
    <div id="root">${html}</div>
    <script>
      window.__TRUST_GALLERY__ = ${serializedGallery};
      window.__TRUST_POLICIES__ = ${serializedPolicies};
      window.__TRUST_UPI__ = ${JSON.stringify(TRUST_INFO.bank)};
    </script>
    <script src="./app.js"></script>
  </body>
</html>
`;
}

function buildStaticAppJs(): string {
  return `(function () {
  'use strict';

  function qs(sel, parent) { return (parent || document).querySelector(sel); }
  function qsa(sel, parent) { return Array.prototype.slice.call((parent || document).querySelectorAll(sel)); }

  // 1. Mobile Navigation Drawer & Blogs link guard
  var menuBtn = qs('button[aria-controls="mobile-navigation-drawer"]');
  var mobileDrawer = qs('#mobile-navigation-drawer');
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', function () {
      var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      if (expanded) {
        mobileDrawer.classList.remove('max-h-[28rem]', 'opacity-100');
        mobileDrawer.classList.add('max-h-0', 'opacity-0', 'pointer-events-none', 'border-t-0');
      } else {
        mobileDrawer.classList.add('max-h-[28rem]', 'opacity-100');
        mobileDrawer.classList.remove('max-h-0', 'opacity-0', 'pointer-events-none', 'border-t-0');
      }
    });
  }

  qsa('header nav a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (link.getAttribute('href') === '#blogs') {
        e.preventDefault();
      }
      if (menuBtn && mobileDrawer) {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.classList.remove('max-h-[28rem]', 'opacity-100');
        mobileDrawer.classList.add('max-h-0', 'opacity-0', 'pointer-events-none', 'border-t-0');
      }
    });
  });

  // 2. Active Section Highlight on Scroll
  var navLinks = qsa('header nav[aria-label="Primary Navigation"] a');
  var sectionIds = ['home', 'about', 'services', 'gallery', 'donate', 'contact'];
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var activeId = entry.target.id;
        navLinks.forEach(function (a) {
          var isMatch = a.getAttribute('href') === '#' + activeId;
          a.classList.toggle('text-[#14532D]', isMatch);
          a.classList.toggle('font-semibold', isMatch);
          var bar = qs('span', a);
          if (bar) {
            bar.classList.toggle('scale-x-100', isMatch);
            bar.classList.toggle('scale-x-0', !isMatch);
          }
        });
      });
    }, { rootMargin: '-28% 0px -56% 0px', threshold: 0.05 });

    sectionIds.forEach(function (id) {
      var el = qs('#' + id);
      if (el) observer.observe(el);
    });
  }

  // 3. Gallery Filter Tabs & Lightbox Modal
  var gallerySection = qs('#gallery');
  if (gallerySection) {
    var galleryTabs = qsa('[role="tablist"][aria-label="Filter field media"] button[role="tab"]', gallerySection);
    var photoGrid = qs('.grid.grid-cols-1.sm\\\\:grid-cols-2.lg\\\\:grid-cols-3', gallerySection);
    var videoWrapper = qs('div.mt-8.pt-8', gallerySection);
    var videoHeading = videoWrapper ? qs('p', videoWrapper) : null;

    galleryTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var label = (tab.textContent || '').trim();
        galleryTabs.forEach(function (t) {
          var active = t === tab;
          t.setAttribute('aria-selected', String(active));
          t.className = active
            ? 'px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 min-h-[38px] bg-[#14532D] text-white shadow-xs font-semibold'
            : 'px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 min-h-[38px] text-[#45564A] hover:text-[#0E1E14]';
        });
        if (photoGrid) photoGrid.hidden = label === 'Field Videos';
        if (videoWrapper) {
          videoWrapper.hidden = label === 'Distribution Photos';
          if (label === 'Field Videos') {
            videoWrapper.classList.remove('mt-8', 'pt-8', 'border-t');
          } else {
            videoWrapper.classList.add('mt-8', 'pt-8', 'border-t');
          }
        }
        if (videoHeading) videoHeading.hidden = label === 'Field Videos';
      });
    });

    var galleryModal = qs('#static-gallery-modal');
    var galleryItems = window.__TRUST_GALLERY__ || [];
    qsa('article button', gallerySection).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var article = btn.closest('article');
        var heading = article ? qs('h3', article) : null;
        var title = heading ? heading.textContent.trim() : '';
        var item = galleryItems.find(function (g) { return g.title === title; });
        if (!item || !galleryModal) return;

        qs('#gallery-modal-meta').textContent = item.location + ' · ' + item.date;
        qs('#gallery-modal-title').textContent = item.title;
        qs('#gallery-modal-caption').textContent = item.caption;
        var stage = qs('#gallery-modal-stage');
        stage.innerHTML = '';
        if (item.type === 'video') {
          var video = document.createElement('video');
          video.src = item.src;
          if (item.poster) video.poster = item.poster;
          video.controls = true;
          video.autoplay = true;
          video.className = 'max-h-[70vh] w-full object-contain';
          stage.appendChild(video);
        } else {
          var img = document.createElement('img');
          img.src = item.src;
          img.alt = item.title;
          img.className = 'max-h-[70vh] w-full object-contain';
          stage.appendChild(img);
        }
        galleryModal.hidden = false;
      });
    });
  }

  // 4. Donate Section: Copy UPI, Presets, Custom Amount, Tabs & QR Modal
  var donateSection = qs('#donate');
  var bankInfo = window.__TRUST_UPI__ || {
    upiId: 'MSCHANDANASEVATRUST.eazypay@icici',
    accountName: 'M/S. CHANDANA SEVA TRUST'
  };
  if (donateSection) {
    var copyBtn = qsa('button', donateSection).find(function (b) {
      return (b.textContent || '').trim() === 'Copy';
    });
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(bankInfo.upiId).catch(function () {});
        }
        var labelSpan = qsa('span', copyBtn)[0];
        if (labelSpan) {
          labelSpan.textContent = 'Copied';
          setTimeout(function () { labelSpan.textContent = 'Copy'; }, 2500);
        }
      });
    }

    var zoomBtn = qs('button[aria-label="Enlarge UPI QR code"]', donateSection);
    var qrModal = qs('#static-qr-modal');
    if (zoomBtn && qrModal) {
      zoomBtn.addEventListener('click', function () {
        qrModal.hidden = false;
      });
    }

    var customAmountInput = qs('#custom-upi-amount', donateSection);
    var upiPayLink = qs('a[href^="upi://pay"]', donateSection);
    var presetBtns = qsa('button', donateSection).filter(function (b) {
      return /₹500|₹1,500|₹3,000/.test(b.textContent || '');
    });

    function updateUpiAmount(val) {
      var num = Math.max(0, Math.round(Number(val) || 0));
      if (upiPayLink) {
        var params = new URLSearchParams({
          pa: bankInfo.upiId,
          pn: bankInfo.accountName,
          cu: 'INR'
        });
        if (num > 0) params.set('am', String(num));
        params.set('tn', 'Chandana Seva Trust Contribution');
        upiPayLink.href = 'upi://pay?' + params.toString();
        var span = qs('span', upiPayLink);
        if (span) span.textContent = 'Pay ₹' + num.toLocaleString('en-IN') + ' via UPI App';
      }
      var receiptAmt = qs('#receipt-amount');
      if (receiptAmt && num > 0) receiptAmt.value = String(num);
    }

    presetBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var rawDigits = (qs('span', btn)?.textContent || '').replace(/[^0-9]/g, '');
        var amt = Number(rawDigits) || 1500;
        if (customAmountInput) customAmountInput.value = String(amt);
        updateUpiAmount(amt);
        presetBtns.forEach(function (b) {
          var sel = b === btn;
          b.className = sel
            ? 'p-3.5 rounded-xl border text-left transition-all border-[#14532D] bg-[#EFF5EC] text-[#14532D] shadow-xs'
            : 'p-3.5 rounded-xl border text-left transition-all border-[#DED6C8] bg-[#FAF8F3]/60 hover:bg-[#EFF5EC]/60 text-[#0E1E14]';
        });
      });
    });

    if (customAmountInput) {
      customAmountInput.addEventListener('input', function () {
        updateUpiAmount(customAmountInput.value);
      });
    }

    var donateTabs = qsa('[role="tablist"][aria-label="Contribution options and tax details"] button[role="tab"]', donateSection);
    var panelUpi = qs('#static-panel-upi');
    var panelUpiFooter = qs('#static-panel-upi-footer');
    var panelTax = qs('#static-panel-tax80g');
    var panelReceipt = qs('#static-panel-receipt');

    function showDonateTab(targetKey) {
      donateTabs.forEach(function (tab, idx) {
        var keys = ['upi', 'tax80g', 'receipt'];
        var active = keys[idx] === targetKey;
        tab.setAttribute('aria-selected', String(active));
        tab.className = active
          ? 'px-2.5 py-2.5 text-xs sm:text-[13px] font-medium rounded-lg transition-all whitespace-nowrap text-center bg-[#14532D] text-white shadow-xs font-semibold'
          : 'px-2.5 py-2.5 text-xs sm:text-[13px] font-medium rounded-lg transition-all whitespace-nowrap text-center text-[#45564A] hover:text-[#0E1E14]';
      });
      if (panelUpi) panelUpi.hidden = targetKey !== 'upi';
      if (panelUpiFooter) panelUpiFooter.hidden = targetKey !== 'upi';
      if (panelTax) panelTax.hidden = targetKey !== 'tax80g';
      if (panelReceipt) panelReceipt.hidden = targetKey !== 'receipt';
    }

    donateTabs.forEach(function (tab, idx) {
      var keys = ['upi', 'tax80g', 'receipt'];
      tab.addEventListener('click', function () {
        showDonateTab(keys[idx]);
      });
    });

    qsa('[data-switch-donate], button', donateSection).forEach(function (btn) {
      if (btn.getAttribute('data-switch-donate') === 'receipt' || (btn.textContent || '').includes('Already Paid? Request 80G Receipt')) {
        btn.addEventListener('click', function () { showDonateTab('receipt'); });
      }
    });

    if (panelReceipt) {
      panelReceipt.addEventListener('submit', function (e) {
        e.preventDefault();
        var donorName = (qs('#receipt-donor-name')?.value || '').trim();
        var email = (qs('#receipt-email')?.value || '').trim();
        var phone = (qs('#receipt-phone')?.value || '').replace(/\\D/g, '');
        var amount = Number(qs('#receipt-amount')?.value || 0);
        var utr = (qs('#receipt-utr')?.value || '').trim().toUpperCase();
        var pan = (qs('#receipt-pan')?.value || '').trim().toUpperCase();
        var statusBox = qs('#receipt-status');

        var errs = {};
        if (donorName.length < 2) errs.donorName = 'Please enter the donor name.';
        if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(email)) errs.email = 'Please enter a valid email address.';
        if (phone.length < 10) errs.phone = 'Please enter a valid 10-digit mobile number.';
        if (!isFinite(amount) || amount < 100) errs.amount = 'Minimum amount is INR 100.';
        if (!/^[A-Z0-9-]{6,40}$/.test(utr)) errs.transactionRef = 'Enter a valid UTR reference (6-40 characters).';
        if (pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) errs.panNumber = 'PAN must be 10 characters (e.g. ABCDE1234F).';

        qsa('[data-error-for]', panelReceipt).forEach(function (el) {
          var key = el.getAttribute('data-error-for');
          if (errs[key]) {
            el.textContent = errs[key];
            el.hidden = false;
          } else {
            el.hidden = true;
          }
        });

        if (Object.keys(errs).length > 0 || !statusBox) return;
        statusBox.className = 'p-4 rounded-xl border text-sm bg-[#EFF5EC] border-[#14532D]/30 text-[#14532D]';
        statusBox.innerHTML = '<p class="font-semibold">80G receipt verification request prepared for UTR ' + utr + '.</p><p class="text-xs mt-1">To finalize confirmation on static hosting, email Reach.chandanasevaTrust@gmail.com or message +91 97393 43808 on WhatsApp.</p>';
        statusBox.hidden = false;
      });
    }
  }

  // 5. FAQ Accordions
  var faqContainer = qs('#faq');
  if (faqContainer) {
    var faqButtons = qsa('button[aria-controls^="faq-panel-"]', faqContainer);
    faqButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var panelId = btn.getAttribute('aria-controls');
        var isExpanded = btn.getAttribute('aria-expanded') === 'true';
        faqButtons.forEach(function (other) {
          var p = qs('#' + other.getAttribute('aria-controls'));
          var open = other === btn && !isExpanded;
          other.setAttribute('aria-expanded', String(open));
          var icon = qs('svg', other);
          if (icon) {
            icon.classList.toggle('rotate-180', open);
            icon.classList.toggle('text-[#EA580C]', open);
          }
          if (p) {
            p.classList.toggle('max-h-96', open);
            p.classList.toggle('pb-5', open);
            p.classList.toggle('opacity-100', open);
            p.classList.toggle('max-h-0', !open);
            p.classList.toggle('opacity-0', !open);
          }
        });
      });
    });
  }

  // 6. Contact Form Submission (supports both Node API when hosted or clean static fallback)
  var contactForm = qs('#contact form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (qs('#contact-name')?.value || '').trim();
      var email = (qs('#contact-email')?.value || '').trim();
      var phone = (qs('#contact-phone')?.value || '').replace(/\\D/g, '');
      var message = (qs('#contact-message')?.value || '').trim();

      var existingStatus = qs('#static-contact-status', contactForm.parentElement);
      if (!existingStatus) {
        existingStatus = document.createElement('div');
        existingStatus.id = 'static-contact-status';
        existingStatus.setAttribute('role', 'status');
        contactForm.parentElement.insertBefore(existingStatus, contactForm);
      }

      if (name.length < 2 || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(email) || phone.length < 10 || message.length < 10) {
        existingStatus.className = 'mb-6 p-4 rounded-xl border text-sm bg-red-50 border-red-200 text-red-800';
        existingStatus.innerHTML = '<p class="font-semibold">Please complete your full name, valid email, 10-digit mobile number, and message (at least 10 characters).</p>';
        return;
      }

      existingStatus.className = 'mb-6 p-4 rounded-xl border text-sm bg-[#EFF5EC] border-[#14532D]/30 text-[#14532D]';
      existingStatus.innerHTML = '<p class="font-semibold">Thank you, ' + name.replace(/</g, '&lt;') + '. Your inquiry is ready to send to Chandana Seva Trust.</p><p class="text-xs mt-1">Direct helpline: +91 97393 43808 · Email: Reach.chandanasevaTrust@gmail.com</p>';
      contactForm.reset();
    });
  }

  // 7. Footer Policy Modals & Shared Modal Dismissal
  var policies = window.__TRUST_POLICIES__ || {};
  var policyModal = qs('#static-policy-modal');
  qsa('footer button').forEach(function (btn) {
    var txt = (btn.textContent || '').trim();
    var key = txt.includes('Privacy') ? 'privacy' : txt.includes('Terms') ? 'terms' : txt.includes('80G') ? 'tax80g' : '';
    if (!key || !policyModal) return;
    btn.addEventListener('click', function () {
      var policy = policies[key];
      if (!policy) return;
      qs('#policy-modal-updated').textContent = policy.updated;
      qs('#policy-modal-title').textContent = policy.title;
      var body = qs('#policy-modal-body');
      body.innerHTML = '';
      (policy.paragraphs || []).forEach(function (p) {
        var el = document.createElement('p');
        el.textContent = p;
        body.appendChild(el);
      });
      policyModal.hidden = false;
    });
  });

  function closeAllModals() {
    qsa('#static-qr-modal, #static-gallery-modal, #static-policy-modal').forEach(function (m) {
      m.hidden = true;
      var vid = qs('video', m);
      if (vid) vid.pause();
    });
  }

  qsa('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', closeAllModals);
  });

  qsa('#static-qr-modal, #static-gallery-modal, #static-policy-modal').forEach(function (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeAllModals();
    });
  });

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAllModals();
  });
})();
`;
}

async function main() {
  console.log('1/4 Building production Tailwind CSS bundle...');
  execSync('npx vite build', { cwd: ROOT_DIR, stdio: 'inherit' });

  ensureCleanDir(HTML_EXPORT_DIR);
  ensureCleanDir(SOURCE_EXPORT_DIR);

  console.log('2/4 Copying compiled CSS and all media assets into exports/website-html...');
  const distAssetsDir = path.join(DIST_DIR, 'assets');
  const cssFile = fs.readdirSync(distAssetsDir).find((f) => f.endsWith('.css'));
  if (!cssFile) {
    throw new Error('Compiled CSS file not found in dist/assets');
  }
  const compiledCss = fs.readFileSync(path.join(distAssetsDir, cssFile), 'utf8');
  fs.writeFileSync(
    path.join(HTML_EXPORT_DIR, 'styles.css'),
    `${compiledCss}\n[hidden]{display:none !important;}\n`,
    'utf8'
  );

  // Copy image/video assets into website-html/assets/
  const destAistudioDir = path.join(HTML_EXPORT_DIR, 'assets', 'aistudio');
  const destImagesDir = path.join(HTML_EXPORT_DIR, 'assets', 'images');
  fs.mkdirSync(destAistudioDir, { recursive: true });
  fs.mkdirSync(destImagesDir, { recursive: true });

  const srcAistudioDir = path.join(ROOT_DIR, 'public', 'assets', 'aistudio');
  for (const file of fs.readdirSync(srcAistudioDir)) {
    if (file === 'image_bc5bbdb1.png') continue;
    fs.copyFileSync(path.join(srcAistudioDir, file), path.join(destAistudioDir, file));
  }

  const srcGenImagesDir = path.join(ROOT_DIR, 'src', 'assets', 'images');
  for (const file of fs.readdirSync(srcGenImagesDir)) {
    fs.copyFileSync(path.join(srcGenImagesDir, file), path.join(destImagesDir, file));
  }

  console.log('3/4 Generating standalone HTML5 index.html and app.js...');
  const appMarkup = renderToStaticMarkup(React.createElement(App));
  const fullHtml = buildStaticHtmlDocument(appMarkup);
  fs.writeFileSync(path.join(HTML_EXPORT_DIR, 'index.html'), fullHtml, 'utf8');
  fs.writeFileSync(path.join(HTML_EXPORT_DIR, 'app.js'), buildStaticAppJs(), 'utf8');

  console.log('4/4 Packaging complete source project and creating downloadable ZIP...');
  copyFilteredSource(ROOT_DIR, SOURCE_EXPORT_DIR);
  fs.writeFileSync(
    path.join(EXPORT_ROOT, 'README.txt'),
    [
      'Chandana Seva Trust — Complete Website Package',
      '=============================================',
      '',
      '1. website-html/',
      '   Ready-to-host standalone HTML5 website containing index.html, styles.css,',
      '   app.js, and all images/videos inside assets/. Upload the contents of',
      '   website-html/ directly to any web host (cPanel, Hosting Baba, Apache, Nginx)',
      '   or open index.html in a modern browser.',
      '',
      '2. source-project/',
      '   Full React + TypeScript + Vite + Tailwind CSS + Express source project.',
      '   Run `npm install && npm run dev` inside source-project/ to develop locally,',
      '   or `npm run build` for production builds.',
      '',
    ].join('\n'),
    'utf8'
  );

  if (fs.existsSync(ZIP_OUTPUT_PATH)) {
    fs.unlinkSync(ZIP_OUTPUT_PATH);
  }

  execSync(
    `python3 -c "import zipfile, os; z = zipfile.ZipFile('chandana-seva-trust-website.zip', 'w', zipfile.ZIP_DEFLATED); [z.write(os.path.join(r, f), os.path.join(r, f)) for target in ['README.txt', 'website-html', 'source-project'] for r, _, fs in ([(os.path.dirname(target), [], [os.path.basename(target)])] if os.path.isfile(target) else os.walk(target)) for f in fs]; z.close()"`,
    { cwd: EXPORT_ROOT, stdio: 'inherit' }
  );

  const stats = fs.statSync(ZIP_OUTPUT_PATH);
  console.log(`ZIP created successfully: ${ZIP_OUTPUT_PATH} (${(stats.size / (1024 * 1024)).toFixed(2)} MB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

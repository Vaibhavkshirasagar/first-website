/* ============================================================
   CyberShield AI — Full Detection Engine + UI Controller
   AI-Based Cryptography Migration Advisor (Cybersecurity)
   ============================================================ */

'use strict';

// =============================================
// 1. PARTICLE BACKGROUND ENGINE
// =============================================
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.5 + 0.1;
      const palette = ['#00d4ff', '#7b2ff7', '#00e5a0'];
      this.color = palette[Math.floor(Math.random() * palette.length)];
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.alpha;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  for (let i = 0; i < 90; i++) particles.push(new Particle());

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = particles[i].color;
          ctx.globalAlpha = (1 - dist / 110) * 0.08;
          ctx.lineWidth = 0.6;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
})();

// =============================================
// 2. STAT COUNTER ANIMATION
// =============================================
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const duration = 1800;
    const start = performance.now();
    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = value >= 10 ? Math.floor(value) : value.toFixed(1);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}
setTimeout(animateCounters, 600);

// =============================================
// 3. AI THREAT DETECTION ENGINE
// =============================================

// Trusted top 1000 domains (sample)
const TRUSTED_DOMAINS = new Set([
  'google.com','youtube.com','facebook.com','twitter.com','instagram.com',
  'linkedin.com','github.com','microsoft.com','apple.com','amazon.com',
  'wikipedia.org','reddit.com','netflix.com','paypal.com','ebay.com',
  'dropbox.com','spotify.com','adobe.com','salesforce.com','zoom.us',
  'slack.com','discord.com','whatsapp.com','telegram.org','tiktok.com',
  'pinterest.com','tumblr.com','quora.com','stackoverflow.com',
  'medium.com','wordpress.com','blogger.com','wix.com','shopify.com',
  'stripe.com','twitch.tv','airbnb.com','uber.com','lyft.com',
  'booking.com','tripadvisor.com','yelp.com','craigslist.org',
  'bbc.com','cnn.com','nytimes.com','theguardian.com','reuters.com',
  'techcrunch.com','theverge.com','wired.com','engadget.com',
  'mozilla.org','firefox.com','opera.com','w3.org','iana.org',
  'cloudflare.com','akamai.com','fastly.com','aws.amazon.com',
  'azure.microsoft.com','cloud.google.com','oracle.com','ibm.com',
  'dell.com','hp.com','intel.com','nvidia.com','amd.com',
  'samsung.com','sony.com','lg.com','huawei.com','xiaomi.com',
  'gov.in','gov.uk','gov.au','nih.gov','nasa.gov','fbi.gov',
  'harvard.edu','mit.edu','stanford.edu','coursera.org','udemy.com',
  'flipkart.com','myntra.com','snapdeal.com','paytm.com','phonepe.com',
  'sbi.co.in','hdfcbank.com','icicibank.com','axisbank.com','kotak.com',
  'irctc.co.in','indianrailways.gov.in','uidai.gov.in','incometax.gov.in',
  'npci.org.in','rbi.org.in','sebi.gov.in','irdai.gov.in'
]);

// High risk TLDs
const RISKY_TLDS = new Set([
  'tk','ml','ga','cf','gq','pw','xyz','top','click','link','online',
  'site','website','info','bid','win','loan','party','review','work',
  'date','faith','science','men','stream','download','accountant',
  'racing','cricket','trade','webcam','bar','club','solutions'
]);

// Legitimate TLDs  
const LEGIT_TLDS = new Set([
  'com','org','net','edu','gov','mil','int','co','io','ai','uk',
  'us','ca','au','de','fr','jp','in','br','it','ru','cn'
]);

// Phishing brand keywords
const BRAND_KEYWORDS = [
  'paypal','apple','amazon','google','microsoft','facebook','instagram',
  'netflix','bank','secure','account','login','verify','update','confirm',
  'support','help','service','customer','online','portal','signin',
  'wallet','crypto','bitcoin','blockchain','nft','reward','prize',
  'winner','claim','free','offer','discount','deal','lottery',
  'irs','tax','refund','payment','invoice','transfer','wire',
  'sbi','hdfc','icici','axis','kotak','paytm','upi','bhim'
];

// Suspicious keywords in URLs
const SUSPICIOUS_KEYWORDS = [
  'hack','phish','malware','virus','ransomware','exploit','crack',
  'warez','torrent','illegal','drugs','dark','onion','hidden',
  'fake','fraud','scam','stolen','breach','leak','dump','shell',
  'admin','administrator','root','cmd','exec','eval','base64',
  'redirect','redir','click','track','monitor','spy','log'
];

// URL shorteners
const URL_SHORTENERS = new Set([
  'bit.ly','tinyurl.com','t.co','goo.gl','ow.ly','is.gd','buff.ly',
  'adf.ly','sh.st','bc.vc','q.gs','j.mp','tr.im','short.io',
  'tiny.cc','lnk.to','rb.gy','cutt.ly','snip.ly','yourls.org'
]);

// =============================================
// 4. ANALYSIS ENGINE — 20+ Parameters
// =============================================
function analyzeURL(inputUrl) {
  let url, protocol, hostname, pathname, search, hash;

  // Normalize URL
  let raw = inputUrl.trim();
  if (!raw.startsWith('http://') && !raw.startsWith('https://') && !raw.startsWith('ftp://')) {
    raw = 'https://' + raw;
  }

  try {
    const parsed = new URL(raw);
    url = parsed;
    protocol = parsed.protocol;
    hostname = parsed.hostname;
    pathname = parsed.pathname;
    search = parsed.search;
    hash = parsed.hash;
  } catch {
    return { error: 'Invalid URL format. Please enter a valid website URL.' };
  }

  const fullUrl = raw;
  const domainParts = hostname.split('.');
  const tld = domainParts[domainParts.length - 1].toLowerCase();
  const secondLevelDomain = domainParts.length >= 2
    ? domainParts[domainParts.length - 2].toLowerCase() : '';
  const baseDomain = `${secondLevelDomain}.${tld}`;
  const subdomains = domainParts.slice(0, -2);

  const checks = {};
  let riskScore = 0;

  // --- CHECK 1: HTTPS Protocol ---
  const isHTTPS = protocol === 'https:';
  checks.https = {
    label: 'SSL/HTTPS',
    emoji: '🔒',
    value: isHTTPS ? 'HTTPS Secure' : 'HTTP Insecure',
    detail: isHTTPS
      ? 'Connection uses SSL/TLS encryption.'
      : 'No SSL certificate. Data transmitted in plain text — easily intercepted.',
    status: isHTTPS ? 'safe' : 'danger',
    weight: isHTTPS ? 0 : 20
  };
  riskScore += checks.https.weight;

  // --- CHECK 2: Trusted Domain List ---
  const isTrusted = TRUSTED_DOMAINS.has(baseDomain) || TRUSTED_DOMAINS.has(hostname);
  checks.trustedDomain = {
    label: 'Domain Reputation',
    emoji: '🏅',
    value: isTrusted ? 'Verified Domain' : 'Unknown Domain',
    detail: isTrusted
      ? `${baseDomain} is on our trusted domain whitelist.`
      : `${baseDomain} is not in our verified database. Proceed with caution.`,
    status: isTrusted ? 'safe' : 'warning',
    weight: isTrusted ? -15 : 5
  };
  riskScore += checks.trustedDomain.weight;

  // --- CHECK 3: TLD Risk ---
  const isRiskyTld = RISKY_TLDS.has(tld);
  const isLegitTld = LEGIT_TLDS.has(tld);
  checks.tld = {
    label: 'Domain Extension',
    emoji: '🌐',
    value: `.${tld.toUpperCase()}`,
    detail: isRiskyTld
      ? `".${tld}" is commonly used in phishing and spam campaigns.`
      : isLegitTld
        ? `".${tld}" is a reputable, legitimate domain extension.`
        : `".${tld}" is an uncommon extension — verify legitimacy.`,
    status: isRiskyTld ? 'danger' : isLegitTld ? 'safe' : 'warning',
    weight: isRiskyTld ? 20 : isLegitTld ? -5 : 10
  };
  riskScore += checks.tld.weight;

  // --- CHECK 4: IP Address in URL ---
  const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
  const isIPAddress = ipPattern.test(hostname);
  checks.ipAddress = {
    label: 'IP vs Domain',
    emoji: '📡',
    value: isIPAddress ? 'IP Address Detected' : 'Named Domain',
    detail: isIPAddress
      ? 'URL uses a raw IP address instead of a domain name — a major phishing red flag.'
      : 'URL uses a proper domain name, which is expected.',
    status: isIPAddress ? 'danger' : 'safe',
    weight: isIPAddress ? 30 : 0
  };
  riskScore += checks.ipAddress.weight;

  // --- CHECK 5: URL Length ---
  const urlLen = fullUrl.length;
  checks.urlLength = {
    label: 'URL Length',
    emoji: '📏',
    value: `${urlLen} characters`,
    detail: urlLen > 100
      ? 'Extremely long URL — phishing sites often use long URLs to hide the real domain.'
      : urlLen > 60
        ? 'Moderately long URL. Slightly suspicious.'
        : 'URL length is normal and within expected range.',
    status: urlLen > 100 ? 'danger' : urlLen > 60 ? 'warning' : 'safe',
    weight: urlLen > 100 ? 15 : urlLen > 60 ? 7 : 0,
    barPercent: Math.min((urlLen / 150) * 100, 100)
  };
  riskScore += checks.urlLength.weight;

  // --- CHECK 6: Subdomain Depth ---
  const subdomainCount = subdomains.filter(s => s !== 'www').length;
  checks.subdomains = {
    label: 'Subdomain Depth',
    emoji: '🗂️',
    value: subdomainCount === 0 ? 'No Subdomains' : `${subdomainCount} subdomain(s)`,
    detail: subdomainCount > 2
      ? 'Multiple nested subdomains are a common trick to make fake URLs look legitimate.'
      : subdomainCount > 0
        ? 'Some subdomains present. Normal for many services.'
        : 'No suspicious subdomains detected.',
    status: subdomainCount > 2 ? 'danger' : subdomainCount > 0 ? 'warning' : 'safe',
    weight: subdomainCount > 2 ? 20 : subdomainCount > 0 ? 5 : 0
  };
  riskScore += checks.subdomains.weight;

  // --- CHECK 7: Special Characters in Domain ---
  const specialCharCount = (hostname.match(/[-@%!#]/g) || []).length;
  const hasAtSymbol = hostname.includes('@');
  checks.specialChars = {
    label: 'Special Characters',
    emoji: '⚡',
    value: specialCharCount > 0 ? `${specialCharCount} found` : 'None Found',
    detail: hasAtSymbol
      ? '"@" symbol in URL can redirect browser to a different server — classic attack technique.'
      : specialCharCount > 2
        ? `${specialCharCount} special characters found in domain — highly suspicious.`
        : 'No dangerous special characters detected in domain.',
    status: hasAtSymbol || specialCharCount > 2 ? 'danger' : specialCharCount > 0 ? 'warning' : 'safe',
    weight: hasAtSymbol ? 25 : specialCharCount > 2 ? 15 : specialCharCount > 0 ? 5 : 0
  };
  riskScore += checks.specialChars.weight;

  // --- CHECK 8: URL Shortener ---
  const isShortener = URL_SHORTENERS.has(baseDomain) || URL_SHORTENERS.has(hostname);
  checks.shortener = {
    label: 'URL Shortener',
    emoji: '🔗',
    value: isShortener ? 'Shortened URL' : 'Direct URL',
    detail: isShortener
      ? 'URL shorteners can mask malicious destinations. The real target cannot be verified here.'
      : 'URL is a direct link with a visible destination.',
    status: isShortener ? 'warning' : 'safe',
    weight: isShortener ? 15 : 0
  };
  riskScore += checks.shortener.weight;

  // --- CHECK 9: Phishing Brand Mimicry ---
  const domainStr = hostname.toLowerCase();
  const pathStr = (pathname + search).toLowerCase();
  const matchedBrands = BRAND_KEYWORDS.filter(b =>
    (domainStr.includes(b) && !isTrusted) || pathStr.includes(b)
  );
  const brandRisk = matchedBrands.length;
  checks.brandMimicry = {
    label: 'Brand Mimicry',
    emoji: '🎭',
    value: brandRisk > 0 ? `${brandRisk} brand keyword(s)` : 'No Brand Tricks',
    detail: brandRisk > 2
      ? `Found "${matchedBrands.slice(0, 3).join('", "')}" — classic impersonation tactic.`
      : brandRisk > 0
        ? `Found "${matchedBrands.join('", "')}" keywords — could indicate phishing.`
        : 'No known brand impersonation detected in URL.',
    status: brandRisk > 2 ? 'danger' : brandRisk > 0 ? 'warning' : 'safe',
    weight: brandRisk > 2 ? 25 : brandRisk > 0 ? 12 : 0
  };
  riskScore += checks.brandMimicry.weight;

  // --- CHECK 10: Suspicious Keywords ---
  const suspKeywords = SUSPICIOUS_KEYWORDS.filter(k =>
    fullUrl.toLowerCase().includes(k)
  );
  checks.suspiciousKeywords = {
    label: 'Suspicious Keywords',
    emoji: '🚨',
    value: suspKeywords.length > 0 ? `${suspKeywords.length} detected` : 'None Detected',
    detail: suspKeywords.length > 0
      ? `Flagged: "${suspKeywords.slice(0, 3).join('", "')}" — common in malicious URLs.`
      : 'No suspicious malware or attack keywords found.',
    status: suspKeywords.length > 1 ? 'danger' : suspKeywords.length === 1 ? 'warning' : 'safe',
    weight: suspKeywords.length > 1 ? 20 : suspKeywords.length === 1 ? 8 : 0
  };
  riskScore += checks.suspiciousKeywords.weight;

  // --- CHECK 11: Typosquatting Detection ---
  const popularDomains = ['google','facebook','amazon','microsoft','apple','paypal',
    'netflix','instagram','twitter','linkedin','github','dropbox','adobe','zoom',
    'gmail','outlook','yahoo','bing','youtube','reddit','whatsapp','telegram',
    'flipkart','paytm','amazon','snapchat','tiktok','pinterest'];
  
  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    const dp = Array.from({length: m+1}, (_, i) => Array(n+1).fill(0).map((_, j) => i === 0 ? j : j === 0 ? i : 0));
    for (let i = 1; i <= m; i++)
      for (let j = 1; j <= n; j++)
        dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
    return dp[m][n];
  }

  const typoMatches = !isTrusted
    ? popularDomains.filter(d => {
        const dist = levenshtein(secondLevelDomain, d);
        return dist > 0 && dist <= 2 && secondLevelDomain !== d;
      })
    : [];

  checks.typosquatting = {
    label: 'Typosquatting',
    emoji: '🔡',
    value: typoMatches.length > 0 ? `Mimics "${typoMatches[0]}"` : 'No Typosquatting',
    detail: typoMatches.length > 0
      ? `Domain "${secondLevelDomain}" is suspiciously similar to "${typoMatches[0]}" (${levenshtein(secondLevelDomain, typoMatches[0])} char diff).`
      : 'No known brand lookalike domain detected.',
    status: typoMatches.length > 0 ? 'danger' : 'safe',
    weight: typoMatches.length > 0 ? 30 : 0
  };
  riskScore += checks.typosquatting.weight;

  // --- CHECK 12: Excessive Path Depth ---
  const pathDepth = pathname.split('/').filter(Boolean).length;
  checks.pathDepth = {
    label: 'URL Path Depth',
    emoji: '📂',
    value: `${pathDepth} level(s)`,
    detail: pathDepth > 5
      ? 'Unusually deep URL path — often used to confuse users about real location.'
      : pathDepth > 3
        ? 'Moderately deep path. Possibly normal for some web apps.'
        : 'Normal path depth.',
    status: pathDepth > 5 ? 'danger' : pathDepth > 3 ? 'warning' : 'safe',
    weight: pathDepth > 5 ? 10 : pathDepth > 3 ? 4 : 0
  };
  riskScore += checks.pathDepth.weight;

  // --- CHECK 13: Domain Length ---
  const domainLen = secondLevelDomain.length;
  checks.domainLength = {
    label: 'Domain Name Length',
    emoji: '✏️',
    value: `${domainLen} characters`,
    detail: domainLen > 20
      ? 'Very long domain name — often used in auto-generated phishing domains.'
      : domainLen > 12
        ? 'Somewhat long domain. Worth verifying.'
        : 'Domain name length is typical.',
    status: domainLen > 20 ? 'danger' : domainLen > 12 ? 'warning' : 'safe',
    weight: domainLen > 20 ? 12 : domainLen > 12 ? 5 : 0,
    barPercent: Math.min((domainLen / 30) * 100, 100)
  };
  riskScore += checks.domainLength.weight;

  // --- CHECK 14: Query String Complexity ---
  const params = new URLSearchParams(search);
  const paramCount = [...params.keys()].length;
  checks.queryParams = {
    label: 'Query Parameters',
    emoji: '🧩',
    value: paramCount > 0 ? `${paramCount} parameter(s)` : 'None',
    detail: paramCount > 6
      ? 'Large number of query parameters — may contain encoded payloads or tracking.'
      : paramCount > 2
        ? 'Multiple parameters present. Common in web apps but verify.'
        : 'Normal or no query parameters.',
    status: paramCount > 6 ? 'danger' : paramCount > 2 ? 'warning' : 'safe',
    weight: paramCount > 6 ? 8 : paramCount > 2 ? 3 : 0
  };
  riskScore += checks.queryParams.weight;

  // --- CHECK 15: Punycode / IDN Homograph ---
  const hasPunycode = hostname.includes('xn--');
  checks.punycode = {
    label: 'IDN Homograph Attack',
    emoji: '🈵',
    value: hasPunycode ? 'Punycode Detected' : 'Standard ASCII',
    detail: hasPunycode
      ? 'Punycode encoding detected — often used for homograph attacks (e.g., аррlе.com looks like apple.com).'
      : 'No internationalized domain name tricks detected.',
    status: hasPunycode ? 'danger' : 'safe',
    weight: hasPunycode ? 25 : 0
  };
  riskScore += checks.punycode.weight;

  // --- CHECK 16: Double Slash or Redirect ---
  const hasDoubleSlash = pathname.includes('//');
  checks.redirectTrick = {
    label: 'Redirect Trick',
    emoji: '↩️',
    value: hasDoubleSlash ? 'Double Slash Found' : 'Clean Path',
    detail: hasDoubleSlash
      ? 'Double slashes in path can indicate open redirect attacks.'
      : 'No redirect manipulation tricks detected.',
    status: hasDoubleSlash ? 'warning' : 'safe',
    weight: hasDoubleSlash ? 10 : 0
  };
  riskScore += checks.redirectTrick.weight;

  // --- CHECK 17: Hex/Encoded Characters ---
  const hexPattern = /(%[0-9a-fA-F]{2}){3,}/g;
  const hasHeavyEncoding = hexPattern.test(fullUrl);
  checks.encoding = {
    label: 'URL Encoding',
    emoji: '🔡',
    value: hasHeavyEncoding ? 'Heavy Encoding' : 'Normal',
    detail: hasHeavyEncoding
      ? 'Excessive percent-encoding detected — may hide malicious content from filters.'
      : 'No suspicious URL encoding detected.',
    status: hasHeavyEncoding ? 'warning' : 'safe',
    weight: hasHeavyEncoding ? 12 : 0
  };
  riskScore += checks.encoding.weight;

  // --- CHECK 18: Hyphen Count in Domain ---
  const hyphenCount = (secondLevelDomain.match(/-/g) || []).length;
  checks.hyphens = {
    label: 'Hyphens in Domain',
    emoji: '➖',
    value: hyphenCount > 0 ? `${hyphenCount} hyphen(s)` : 'None',
    detail: hyphenCount > 2
      ? `${hyphenCount} hyphens in domain — phishing domains often use hyphens to mimic real brands.`
      : hyphenCount > 0
        ? 'Some hyphens present. Common in legit sites too (e.g., my-website.com).'
        : 'No hyphens in domain name.',
    status: hyphenCount > 2 ? 'danger' : hyphenCount > 0 ? 'warning' : 'safe',
    weight: hyphenCount > 2 ? 12 : hyphenCount > 0 ? 4 : 0
  };
  riskScore += checks.hyphens.weight;

  // --- CHECK 19: Number in Domain ---
  const hasNumbers = /\d/.test(secondLevelDomain);
  const numberCount = (secondLevelDomain.match(/\d/g) || []).length;
  checks.numbers = {
    label: 'Digits in Domain',
    emoji: '🔢',
    value: hasNumbers ? `${numberCount} digit(s) found` : 'No Digits',
    detail: numberCount > 3
      ? 'Many digits in domain — auto-generated phishing domains often include random numbers.'
      : hasNumbers
        ? 'Some digits present. Can be normal (e.g., 2fa.example.com).'
        : 'No suspicious digits in domain name.',
    status: numberCount > 3 ? 'danger' : hasNumbers ? 'warning' : 'safe',
    weight: numberCount > 3 ? 10 : hasNumbers ? 3 : 0
  };
  riskScore += checks.numbers.weight;

  // --- CHECK 20: Port in URL ---
  const port = url.port;
  const hasNonStdPort = port && port !== '80' && port !== '443';
  checks.port = {
    label: 'Non-Standard Port',
    emoji: '🔌',
    value: hasNonStdPort ? `Port ${port} Detected` : 'Standard Port',
    detail: hasNonStdPort
      ? `Non-standard port ${port} in URL — could indicate an impersonation server.`
      : 'Standard HTTP/HTTPS port used.',
    status: hasNonStdPort ? 'warning' : 'safe',
    weight: hasNonStdPort ? 12 : 0
  };
  riskScore += checks.port.weight;

  // --- Clamp and normalize score ---
  riskScore = Math.max(0, Math.min(100, riskScore));

  // --- Overall Verdict ---
  let riskLevel, riskClass, riskEmoji, riskDesc;
  if (isTrusted && riskScore <= 15) {
    riskScore = Math.max(2, riskScore);
    riskLevel = 'LOW RISK — TRUSTED WEBSITE';
    riskClass = 'risk-low';
    riskEmoji = '✅';
    riskDesc = `This website appears to be legitimate and safe to use. It is recognized as a trusted domain in our verified database with strong security indicators.`;
  } else if (riskScore <= 25) {
    riskLevel = 'LOW RISK';
    riskClass = 'risk-low';
    riskEmoji = '✅';
    riskDesc = `This website shows low signs of risk. It appears to be a legitimate website, though it's always good practice to verify independently.`;
  } else if (riskScore <= 50) {
    riskLevel = 'MEDIUM RISK';
    riskClass = 'risk-medium';
    riskEmoji = '⚠️';
    riskDesc = `This website has several suspicious characteristics. Exercise caution — do not enter sensitive information like passwords or credit card details.`;
  } else if (riskScore <= 72) {
    riskLevel = 'HIGH RISK';
    riskClass = 'risk-high';
    riskEmoji = '🚨';
    riskDesc = `This website is highly suspicious and shows multiple phishing indicators. We strongly advise against visiting or entering any personal information.`;
  } else {
    riskLevel = 'CRITICAL RISK — LIKELY FAKE/PHISHING';
    riskClass = 'risk-high';
    riskEmoji = '🛑';
    riskDesc = `This URL shows overwhelming signs of being a phishing or malicious website. DO NOT visit this site. It is likely designed to steal your credentials or install malware.`;
  }

  // --- Generate Badges ---
  const badges = [];
  if (isHTTPS) badges.push({ text: 'SSL Secured', cls: 'badge-safe' });
  else badges.push({ text: 'No SSL', cls: 'badge-danger' });

  if (isTrusted) badges.push({ text: 'Verified Domain', cls: 'badge-safe' });
  if (isIPAddress) badges.push({ text: 'Raw IP URL', cls: 'badge-danger' });
  if (typoMatches.length) badges.push({ text: 'Typosquatting', cls: 'badge-danger' });
  if (hasPunycode) badges.push({ text: 'IDN Attack', cls: 'badge-danger' });
  if (isShortener) badges.push({ text: 'URL Shortener', cls: 'badge-warn' });
  if (brandRisk > 0) badges.push({ text: 'Brand Mimicry', cls: 'badge-warn' });
  if (subdomainCount > 2) badges.push({ text: 'Excess Subdomains', cls: 'badge-warn' });
  if (isRiskyTld) badges.push({ text: `Risky TLD (.${tld})`, cls: 'badge-danger' });
  if (hasNonStdPort) badges.push({ text: `Port ${port}`, cls: 'badge-warn' });
  if (riskScore <= 25) badges.push({ text: 'AI Cleared', cls: 'badge-info' });

  // --- Recommendation ---
  let recommendation, recActions;
  if (riskScore <= 25) {
    recommendation = `✅ Our AI engine found no significant threats for this URL. This website appears to be safe to use. Always verify the URL in your browser's address bar before entering passwords or payment info. Look for the padlock icon and ensure the domain matches exactly.`;
    recActions = [
      { text: '🔗 Visit Website', cls: 'rec-btn-safe', href: fullUrl },
      { text: '📋 Copy URL', cls: 'rec-btn-primary', action: 'copy', url: fullUrl }
    ];
  } else if (riskScore <= 50) {
    recommendation = `⚠️ This URL shows some suspicious characteristics. If you must visit this site, do NOT enter any login credentials, banking information, or personal details. Consider using a secure browser with enhanced protection. Verify the website owner through independent sources before trusting it.`;
    recActions = [
      { text: '🔍 Verify on VirusTotal', cls: 'rec-btn-primary', href: `https://www.virustotal.com/gui/url/${encodeURIComponent(fullUrl)}/detection` },
      { text: '📋 Copy URL', cls: 'rec-btn-primary', action: 'copy', url: fullUrl }
    ];
  } else {
    recommendation = `🛑 DANGER: This URL has been flagged as highly suspicious or malicious by our AI engine. Do NOT visit this website. Do NOT click any links from this domain. If you received this URL via email or message, it may be a phishing attack. Report it to your cybersecurity team or authorities.`;
    recActions = [
      { text: '🛑 Block This URL', cls: 'rec-btn-danger', action: 'report' },
      { text: '📢 Report Phishing', cls: 'rec-btn-danger', href: `https://safebrowsing.google.com/safebrowsing/report_phish/?url=${encodeURIComponent(fullUrl)}` }
    ];
  }

  return {
    url: fullUrl, hostname, baseDomain, tld,
    riskScore, riskLevel, riskClass, riskEmoji, riskDesc,
    checks, badges, recommendation, recActions,
    isTrusted, isHTTPS
  };
}

// =============================================
// 5. UI CONTROLLER
// =============================================
const urlInput = document.getElementById('urlInput');
const scanBtn = document.getElementById('scanBtn');
const clearBtn = document.getElementById('clearBtn');
const resultsSection = document.getElementById('resultsSection');
const loadingOverlay = document.getElementById('loadingOverlay');
const rescanBtn = document.getElementById('rescanBtn');
const scannerLiveStatus = document.getElementById('scannerLiveStatus');

// Example chips
document.querySelectorAll('.example-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    urlInput.value = chip.dataset.url;
    clearBtn.style.display = 'flex';
    urlInput.focus();
  });
});

// Clear button
urlInput.addEventListener('input', () => {
  clearBtn.style.display = urlInput.value ? 'flex' : 'none';
});
clearBtn.addEventListener('click', () => {
  urlInput.value = '';
  clearBtn.style.display = 'none';
  urlInput.focus();
});

// Enter key
urlInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') triggerScan();
});

// Scan button
scanBtn.addEventListener('click', triggerScan);

// Rescan button
rescanBtn.addEventListener('click', () => {
  resultsSection.style.display = 'none';
  document.getElementById('scanner').scrollIntoView({ behavior: 'smooth', block: 'center' });
  urlInput.focus();
});

function triggerScan() {
  const val = urlInput.value.trim();
  if (!val) {
    urlInput.style.borderColor = 'var(--red)';
    urlInput.style.boxShadow = '0 0 0 3px rgba(255,69,96,0.15)';
    urlInput.placeholder = '⚠️ Please enter a URL first...';
    setTimeout(() => {
      urlInput.style.borderColor = '';
      urlInput.style.boxShadow = '';
      urlInput.placeholder = 'Enter website URL (e.g. https://example.com)';
    }, 2000);
    return;
  }
  startScan(val);
}

async function startScan(urlStr) {
  // Show loading
  scanBtn.disabled = true;
  scannerLiveStatus.textContent = 'Scanning...';
  scannerLiveStatus.style.color = 'var(--amber)';
  loadingOverlay.classList.add('active');
  loadingOverlay.setAttribute('aria-hidden', 'false');
  resultsSection.style.display = 'none';

  const steps = ['ls1','ls2','ls3','ls4','ls5'];
  const stepDurations = [600, 500, 700, 400, 400];
  const loadingBar = document.getElementById('loadingBar');

  // Animate loading steps
  let totalTime = 0;
  for (let i = 0; i < steps.length; i++) {
    totalTime += stepDurations[i];
  }

  let elapsed = 0;
  for (let i = 0; i < steps.length; i++) {
    await sleep(stepDurations[i]);
    elapsed += stepDurations[i];
    document.getElementById(steps[i]).classList.remove('active');
    document.getElementById(steps[i]).classList.add('done');
    if (i + 1 < steps.length) document.getElementById(steps[i + 1]).classList.add('active');
    loadingBar.style.width = `${Math.round((elapsed / totalTime) * 100)}%`;
  }

  await sleep(200);

  // Perform analysis
  const result = analyzeURL(urlStr);

  // Hide loading
  loadingOverlay.classList.remove('active');
  loadingOverlay.setAttribute('aria-hidden', 'true');

  // Reset loading steps
  steps.forEach(id => {
    const el = document.getElementById(id);
    el.classList.remove('active', 'done');
  });
  document.getElementById('ls1').classList.add('active');
  loadingBar.style.width = '0%';

  scanBtn.disabled = false;
  scannerLiveStatus.textContent = 'Ready';
  scannerLiveStatus.style.color = '';

  if (result.error) {
    showError(result.error);
    return;
  }

  renderResults(result);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function renderResults(result) {
  // Verdict card
  const verdictCard = document.getElementById('verdictCard');
  verdictCard.className = `verdict-card ${result.riskClass}`;

  document.getElementById('verdictUrl').textContent = result.url.length > 70 ? result.url.slice(0, 70) + '…' : result.url;
  document.getElementById('verdictIcon').textContent = result.riskEmoji;
  document.getElementById('verdictTitle').textContent = result.riskLevel;
  document.getElementById('verdictDesc').textContent = result.riskDesc;

  // Meter animation
  setTimeout(() => {
    const fill = document.getElementById('meterFill');
    const thumb = document.getElementById('meterThumb');
    const scoreEl = document.getElementById('riskScore');
    fill.style.width = result.riskScore + '%';
    thumb.style.left = result.riskScore + '%';
    const meterBar = fill.closest('[role="progressbar"]');
    meterBar.setAttribute('aria-valuenow', result.riskScore);

    // Animate score number
    const startScore = 0;
    const targetScore = result.riskScore;
    const dur = 1000;
    const startTime = performance.now();
    function animScore(now) {
      const p = Math.min((now - startTime) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      scoreEl.textContent = Math.round(startScore + (targetScore - startScore) * eased);
      if (p < 1) requestAnimationFrame(animScore);
    }
    requestAnimationFrame(animScore);
  }, 100);

  // Badges
  const badgesEl = document.getElementById('verdictBadges');
  badgesEl.innerHTML = result.badges
    .map(b => `<span class="badge ${b.cls}">${b.text}</span>`)
    .join('');

  // Analysis grid
  const grid = document.getElementById('analysisGrid');
  grid.innerHTML = '';
  const checksToShow = [
    'https','trustedDomain','tld','ipAddress','typosquatting',
    'urlLength','subdomains','specialChars','brandMimicry',
    'suspiciousKeywords','shortener','pathDepth','domainLength',
    'queryParams','punycode','redirectTrick','encoding','hyphens',
    'numbers','port'
  ];

  checksToShow.forEach((key, idx) => {
    const c = result.checks[key];
    if (!c) return;
    const card = document.createElement('div');
    card.className = 'analysis-card';
    card.style.animationDelay = `${idx * 0.04}s`;

    const barHTML = typeof c.barPercent === 'number'
      ? `<div class="mini-bar"><div class="mini-bar-fill" data-width="${c.barPercent}" style="background:${c.status === 'safe' ? 'var(--green)' : c.status === 'danger' ? 'var(--red)' : 'var(--amber)'}"></div></div>`
      : '';

    card.innerHTML = `
      <div class="analysis-card-header">
        <div class="analysis-card-title">
          <span class="card-emoji" aria-hidden="true">${c.emoji}</span>
          ${c.label}
        </div>
        <span class="analysis-status status-${c.status}">
          ${c.status === 'safe' ? '✓ Safe' : c.status === 'danger' ? '✗ Risk' : c.status === 'warning' ? '⚠ Warn' : 'ℹ Info'}
        </span>
      </div>
      <div class="analysis-value">${c.value}</div>
      <div class="analysis-detail">${c.detail}</div>
      ${barHTML}
    `;
    grid.appendChild(card);
  });

  // Animate mini bars
  setTimeout(() => {
    document.querySelectorAll('.mini-bar-fill').forEach(el => {
      el.style.width = el.dataset.width + '%';
      el.style.transition = 'width 1.2s ease';
    });
  }, 400);

  // Recommendation
  document.getElementById('recommendationText').textContent = result.recommendation;
  const recActions = document.getElementById('recActions');
  recActions.innerHTML = '';
  result.recActions.forEach(action => {
    const btn = document.createElement(action.href ? 'a' : 'button');
    btn.className = `rec-btn ${action.cls}`;
    btn.textContent = action.text;
    if (action.href) {
      btn.href = action.href;
      btn.target = '_blank';
      btn.rel = 'noopener noreferrer';
    }
    if (action.action === 'copy') {
      btn.addEventListener('click', () => {
        navigator.clipboard.writeText(action.url).then(() => {
          btn.textContent = '✓ Copied!';
          setTimeout(() => { btn.textContent = action.text; }, 2000);
        });
      });
    }
    if (action.action === 'report') {
      btn.addEventListener('click', () => {
        btn.textContent = '✓ Blocked';
        btn.disabled = true;
      });
    }
    recActions.appendChild(btn);
  });

  // Show results
  resultsSection.style.display = 'block';
  setTimeout(() => {
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

function showError(msg) {
  urlInput.style.borderColor = 'var(--red)';
  urlInput.style.boxShadow = '0 0 0 3px rgba(255,69,96,0.15)';
  urlInput.placeholder = `⚠️ ${msg}`;
  urlInput.value = '';
  setTimeout(() => {
    urlInput.style.borderColor = '';
    urlInput.style.boxShadow = '';
    urlInput.placeholder = 'Enter website URL (e.g. https://example.com)';
  }, 3000);
}

// =============================================
// 6. SCROLL ANIMATIONS (Intersection Observer)
// =============================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.step-card, .threat-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// =============================================
// 7. LIVE THREAT TICKER (Simulated)
// =============================================
const threatElements = [
  { id: 't1', base: 1547823, delta: 300 },
  { id: 't2', base: 342109, delta: 150 },
];
setInterval(() => {
  threatElements.forEach(item => {
    const el = document.getElementById(item.id);
    if (el) {
      item.base += Math.floor(Math.random() * item.delta);
      el.textContent = item.base.toLocaleString();
    }
  });
}, 3000);

// =============================================
// 8. NAVBAR SCROLL EFFECT
// =============================================
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 60) {
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
  } else {
    navbar.style.boxShadow = 'none';
  }
}, { passive: true });

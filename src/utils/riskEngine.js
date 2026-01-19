/**
 * TRUST.AI - Deterministic Risk Engine
 * No random values - all scores are calculated based on input analysis
 * Enhanced for accurate phishing detection
 */

// Phishing keywords and patterns
const PHISHING_KEYWORDS = [
  'verify', 'confirm', 'suspended', 'locked', 'expired', 'urgent', 'immediate',
  'action required', 'verify account', 'security alert', 'click here', 'update now',
  'limited time', 'act now', 'your account', 'unauthorized', 'login failed',
  'password reset', 'account closure', 'suspended account', 'verify identity',
  'confirm payment', 'billing issue', 'payment failed', 'reactivate account'
];

const URGENCY_KEYWORDS = [
  'urgent', 'immediate', 'asap', 'now', 'expires', 'limited', 'deadline',
  'final notice', 'last chance', 'act immediately', 'within 24 hours',
  'expires soon', 'limited offer', 'today only', 'hurry'
];

// Brand impersonation patterns
const BRAND_KEYWORDS = [
  'amazon', 'paypal', 'apple', 'microsoft', 'google', 'facebook', 'instagram',
  'twitter', 'linkedin', 'bank', 'chase', 'wells fargo', 'visa', 'mastercard',
  'ebay', 'netflix', 'spotify', 'dropbox', 'adobe', 'norton', 'mcafee'
];

// Legitimate domains (for comparison)
const LEGITIMATE_DOMAINS = [
  'amazon.com', 'paypal.com', 'apple.com', 'microsoft.com', 'google.com',
  'facebook.com', 'instagram.com', 'twitter.com', 'linkedin.com',
  'ebay.com', 'netflix.com', 'spotify.com', 'dropbox.com'
];

const MALWARE_INDICATORS = [
  'download', 'install', 'executable', '.exe', '.zip', '.scr', '.bat',
  'virus', 'antivirus', 'scan', 'free software', 'click to download'
];

// Risky TLDs
const RISKY_TLDS = [
  '.tk', '.ml', '.ga', '.cf', '.gq', '.xyz', '.top', '.click', '.download',
  '.online', '.site', '.space', '.store', '.website', '.host'
];

// Shortened URL patterns
const SHORTENED_DOMAINS = [
  'bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'short.link', 'ow.ly',
  'is.gd', 'buff.ly', 'adf.ly', 'sh.st', 'cut.ly', 'tiny.cc'
];

/**
 * Detect phishing patterns in text
 */
export function detectPhishing(text) {
  const lowerText = text.toLowerCase();
  let score = 0;
  const patterns = [];

  PHISHING_KEYWORDS.forEach(keyword => {
    if (lowerText.includes(keyword.toLowerCase())) {
      score += 18;
      patterns.push(`Phishing keyword: "${keyword}"`);
    }
  });

  return { score: Math.min(score, 100), patterns };
}

/**
 * Detect urgency language
 */
export function detectUrgency(text) {
  const lowerText = text.toLowerCase();
  let score = 0;
  const patterns = [];

  URGENCY_KEYWORDS.forEach(keyword => {
    if (lowerText.includes(keyword.toLowerCase())) {
      score += 25;
      patterns.push(`Urgency language: "${keyword}"`);
    }
  });

  return { score: Math.min(score, 100), patterns };
}

/**
 * Detect brand impersonation
 */
export function detectBrandImpersonation(text) {
  const lowerText = text.toLowerCase();
  let score = 0;
  const brands = [];

  BRAND_KEYWORDS.forEach(brand => {
    if (lowerText.includes(brand.toLowerCase())) {
      score += 30;
      brands.push(brand);
    }
  });

  return { 
    score: Math.min(score, 90), 
    patterns: brands.length > 0 ? [`Brand impersonation: ${brands.join(', ')}`] : []
  };
}

/**
 * Detect malware indicators
 */
export function detectMalware(text) {
  const lowerText = text.toLowerCase();
  let score = 0;
  const patterns = [];

  MALWARE_INDICATORS.forEach(indicator => {
    if (lowerText.includes(indicator.toLowerCase())) {
      score += 35;
      patterns.push(`Malware indicator: "${indicator}"`);
    }
  });

  return { score: Math.min(score, 100), patterns };
}

/**
 * Check for typosquatting (brand name variations in URL)
 */
function detectTyposquatting(hostname, text) {
  let score = 0;
  const patterns = [];
  const lowerHostname = hostname.toLowerCase();
  const lowerText = text.toLowerCase();

  BRAND_KEYWORDS.forEach(brand => {
    const brandLower = brand.toLowerCase();
    
    // Check if brand name appears in hostname but domain isn't legitimate
    if (lowerHostname.includes(brandLower)) {
      const isLegitimate = LEGITIMATE_DOMAINS.some(domain => 
        hostname === domain || hostname.endsWith('.' + domain)
      );
      
      if (!isLegitimate) {
        score += 50;
        patterns.push(`Typosquatting detected: "${brand}" in suspicious domain`);
      }
    }
  });

  return { score: Math.min(score, 100), patterns };
}

/**
 * Check for homoglyph attacks (lookalike characters)
 */
function detectHomoglyphs(hostname) {
  let score = 0;
  const patterns = [];
  
  // Common homoglyph patterns
  const suspiciousChars = [
    /[0-9]/g.test(hostname) && hostname.match(/[a-z]+[0-9]+[a-z]+/), // Mixed numbers and letters in middle
    hostname.includes('rn') && hostname.includes('rn').length > 1, // rn looks like m
    hostname.includes('vv') || hostname.includes('ww'), // Multiple v's/w's
  ];

  if (hostname.match(/[0-9]/g) && hostname.length > 10) {
    // Numbers mixed with letters in domains is suspicious
    score += 20;
    patterns.push('Potential homoglyph pattern detected');
  }

  return { score: Math.min(score, 40), patterns };
}

/**
 * Analyze URL for threats - HIGHLY ENHANCED FOR ACCURACY
 */
export function analyzeURL(url) {
  let score = 0;
  const threats = [];
  const patterns = [];

  try {
    // Clean URL - remove protocol if present for analysis
    let urlToAnalyze = url.trim();
    if (!urlToAnalyze.startsWith('http')) {
      urlToAnalyze = 'https://' + urlToAnalyze;
    }

    const urlObj = new URL(urlToAnalyze);
    const hostname = urlObj.hostname.toLowerCase();
    const pathname = urlObj.pathname.toLowerCase();
    const fullUrl = hostname + pathname;
    const searchParams = urlObj.search.toLowerCase();

    // Extract domain parts
    const domainParts = hostname.split('.');
    const mainDomain = domainParts.length >= 2 
      ? domainParts.slice(-2).join('.') 
      : hostname;
    const tld = domainParts.length >= 2 ? domainParts[domainParts.length - 1] : '';

    // Check for IP address - CRITICAL
    const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (ipPattern.test(hostname)) {
      score += 65;
      threats.push('IP-based URL');
      threats.push('Phishing');
      patterns.push('IP address detected (highly suspicious - avoids domain reputation)');
    }

    // Check for shortened URLs - CRITICAL RISK
    SHORTENED_DOMAINS.forEach(domain => {
      if (hostname.includes(domain) || hostname === domain || hostname.endsWith('.' + domain)) {
        score += 60;
        threats.push('Shortened URL');
        threats.push('Phishing');
        patterns.push(`Shortened URL domain: ${domain} (obfuscates destination)`);
      }
    });

    // Check for risky TLDs - HIGH RISK
    RISKY_TLDS.forEach(tld => {
      if (hostname.endsWith(tld)) {
        score += 50;
        threats.push('Risky TLD');
        patterns.push(`Risky top-level domain: ${tld} (commonly used for phishing)`);
      }
    });

    // Typosquatting detection - ENHANCED
    const typosquatting = detectTyposquatting(hostname, fullUrl);
    score += typosquatting.score;
    patterns.push(...typosquatting.patterns);
    if (typosquatting.score > 35) {
      if (!threats.includes('Brand Impersonation')) threats.push('Brand Impersonation');
      if (!threats.includes('Phishing')) threats.push('Phishing');
    }

    // Homoglyph detection - ENHANCED
    const homoglyphs = detectHomoglyphs(hostname);
    score += homoglyphs.score;
    patterns.push(...homoglyphs.patterns);

    // Check for excessive hyphens (common in phishing domains)
    const hyphenCount = (hostname.match(/-/g) || []).length;
    if (hyphenCount > 2) {
      score += 25;
      patterns.push(`Excessive hyphens in domain (${hyphenCount}) - common phishing pattern`);
    }

    // Check for suspicious subdomains - MULTIPLE LEVELS
    const subdomainCount = hostname.split('.').length - 2;
    if (subdomainCount > 2) {
      score += 30;
      patterns.push(`Multiple suspicious subdomains (${subdomainCount} levels)`);
    }

    // Check for very long domains (common in phishing)
    if (hostname.length > 35) {
      score += 25;
      patterns.push(`Unusually long domain name (${hostname.length} chars) - suspicious`);
    }

    // Check for numeric patterns mixed with brand names
    if (hostname.match(/[0-9]/) && hostname.length > 8) {
      const hasBrand = BRAND_KEYWORDS.some(brand => hostname.includes(brand.toLowerCase()));
      if (hasBrand) {
        score += 40;
        patterns.push('Numeric patterns with brand name (typosquatting indicator)');
        if (!threats.includes('Brand Impersonation')) threats.push('Brand Impersonation');
      } else {
        score += 15;
        patterns.push('Numeric patterns in domain (suspicious)');
      }
    }

    // Check for HTTP (non-secure) - HIGH RISK
    if (urlObj.protocol === 'http:') {
      score += 55;
      patterns.push('Non-secure HTTP protocol (credentials at risk - phishing indicator)');
    }

    // Check for suspicious path patterns - PHISHING INDICATORS (MORE AGGRESSIVE)
    const suspiciousPaths = ['login', 'verify', 'account', 'secure', 'update', 'signin', 'sign-in', 'reset', 'password', 'auth', 'signup', 'register'];
    let pathMatches = 0;
    suspiciousPaths.forEach(path => {
      if (pathname.includes(path)) {
        pathMatches++;
        score += 20;
        patterns.push(`Suspicious path pattern: /${path} (credential harvesting)`);
        if (!threats.includes('Phishing')) threats.push('Phishing');
      }
    });
    if (pathMatches >= 2) {
      score += 15; // Bonus for multiple suspicious paths
    }

    // Check for query parameters that are common in phishing - ENHANCED
    const phishingParams = ['redirect', 'return', 'continue', 'next', 'goto', 'url', 'link', 'target'];
    phishingParams.forEach(param => {
      if (searchParams.includes(param + '=')) {
        score += 30;
        patterns.push(`Phishing redirect parameter: ${param} (potential URL hijacking)`);
        if (!threats.includes('Phishing')) threats.push('Phishing');
      }
    });

    // Check for brand names in URL path (not domain) - VERY SUSPICIOUS
    BRAND_KEYWORDS.forEach(brand => {
      const brandLower = brand.toLowerCase();
      if (pathname.includes(brandLower) && !hostname.includes(brandLower)) {
        score += 40;
        patterns.push(`Brand name "${brand}" in URL path (not domain) - impersonation attempt`);
        if (!threats.includes('Brand Impersonation')) threats.push('Brand Impersonation');
        if (!threats.includes('Phishing')) threats.push('Phishing');
      }
    });

    // Check for common phishing keywords in hostname - MORE AGGRESSIVE
    PHISHING_KEYWORDS.forEach(keyword => {
      if (hostname.includes(keyword.toLowerCase())) {
        score += 45;
        patterns.push(`Phishing keyword "${keyword}" in domain - high risk`);
        if (!threats.includes('Phishing')) threats.push('Phishing');
      }
    });

    // Check for brand + suspicious word combinations
    BRAND_KEYWORDS.forEach(brand => {
      const brandLower = brand.toLowerCase();
      if (hostname.includes(brandLower)) {
        const suspiciousCombos = ['security', 'verify', 'update', 'account', 'login', 'secure', 'support'];
        suspiciousCombos.forEach(combo => {
          if (hostname.includes(combo) && !LEGITIMATE_DOMAINS.includes(hostname)) {
            score += 35;
            patterns.push(`Suspicious brand + keyword combo: ${brand} + ${combo}`);
            if (!threats.includes('Brand Impersonation')) threats.push('Brand Impersonation');
          }
        });
      }
    });

    // Check for subdomain trickery (e.g., paypal-security.example.com)
    if (subdomainCount > 0) {
      const subdomain = domainParts[0];
      BRAND_KEYWORDS.forEach(brand => {
        if (subdomain.includes(brand.toLowerCase()) && !LEGITIMATE_DOMAINS.includes(mainDomain)) {
          score += 50;
          patterns.push(`Brand name in subdomain: ${brand} (typosquatting pattern)`);
          if (!threats.includes('Brand Impersonation')) threats.push('Brand Impersonation');
          if (!threats.includes('Phishing')) threats.push('Phishing');
        }
      });
    }

    // Check for suspicious port numbers (not 80/443)
    if (urlObj.port && !['80', '443', ''].includes(urlObj.port)) {
      score += 30;
      patterns.push(`Non-standard port: ${urlObj.port} (potential evasion technique)`);
    }

    // Check for double extensions or suspicious file extensions in URL
    if (pathname.match(/\.(exe|zip|scr|bat|com|vbs|js)$/i)) {
      score += 40;
      patterns.push('Suspicious file extension in URL (malware delivery)');
      if (!threats.includes('Malware')) threats.push('Malware');
    }

  } catch (e) {
    // Invalid URL format - very suspicious
    score += 70;
    threats.push('Invalid URL format');
    patterns.push('Invalid or malformed URL structure (possible evasion)');
  }

  // Minimum score enforcement for URLs - if ANY suspicious pattern found
  if (patterns.length > 0 && score < 25) {
    score = 25; // Minimum suspicious score
  }

  return { score: Math.min(score, 100), threats, patterns };
}

/**
 * Generate AI-style explanation
 */
export function generateAIExplanation(analysis, input, inputType) {
  const factors = [];
  const riskLevel = analysis.riskLevel;

  if (analysis.threats.includes('Phishing')) {
    factors.push('Phishing patterns detected');
  }
  if (analysis.threats.includes('Brand Impersonation')) {
    factors.push('Potential brand impersonation attempt');
  }
  if (analysis.threats.includes('Malware')) {
    factors.push('Malware distribution indicators');
  }
  if (analysis.threats.includes('Shortened URL')) {
    factors.push('URL shortening service (obfuscates destination)');
  }
  if (analysis.patterns.some(p => p.includes('urgency'))) {
    factors.push('Urgency language identified');
  }

  let explanation = 'Analysis indicates ';

  if (riskLevel === 'CRITICAL') {
    explanation += 'a CRITICAL threat level. ';
    explanation += 'Multiple high-severity indicators were identified: ';
  } else if (riskLevel === 'HIGH') {
    explanation += 'a HIGH risk assessment. ';
    explanation += 'Several concerning patterns detected: ';
  } else if (riskLevel === 'SUSPICIOUS') {
    explanation += 'SUSPICIOUS characteristics. ';
    explanation += 'Moderate risk indicators present: ';
  } else if (riskLevel === 'LOW') {
    explanation += 'LOW risk profile. ';
    explanation += 'Minor anomalies noted: ';
  } else {
    explanation += 'SAFE classification. ';
    explanation += 'No significant threats detected. ';
  }

  if (factors.length > 0) {
    explanation += factors.join(', ') + '. ';
  }

  if (analysis.patterns.length > 0) {
    explanation += 'Specific patterns matched: ' + analysis.patterns.slice(0, 4).join('; ') + '.';
  }

  if (inputType === 'url') {
    if (analysis.threats.some(t => t.includes('URL') || t.includes('IP') || t.includes('Shortened'))) {
      explanation += ' URL structure analysis suggests potential redirect or masking techniques commonly used in phishing campaigns.';
    }
    if (analysis.threats.includes('Brand Impersonation')) {
      explanation += ' Domain analysis reveals potential typosquatting or brand impersonation tactics.';
    }
  }

  if (inputType === 'document') {
    if (analysis.threats.includes('Malware') || analysis.threats.includes('Executable File')) {
      explanation += ' File analysis indicates potential malicious code or executable content that could compromise system security.';
    }
    if (analysis.threats.includes('Double Extension Trick') || analysis.threats.includes('Filename Obfuscation')) {
      explanation += ' Filename analysis reveals obfuscation techniques commonly used to hide malicious file types.';
    }
    if (analysis.threats.some(t => t.includes('PDF') || t.includes('JavaScript'))) {
      explanation += ' Document contains embedded scripts or code that could be used for malicious purposes.';
    }
  }

  if (analysis.trustScore < 30) {
    explanation += ' This content exhibits multiple red flags consistent with known cybercriminal tactics and should be avoided.';
  }

  return explanation;
}

/**
 * Analyze file/document for threats
 */
export function analyzeDocument(fileData) {
  let score = 0;
  const threats = [];
  const patterns = [];

  const { name, size, type, extension, content, lastModified } = fileData;
  const fileName = name.toLowerCase();

  // Dangerous file extensions - HIGH RISK
  const dangerousExtensions = [
    'exe', 'bat', 'cmd', 'com', 'pif', 'scr', 'vbs', 'js', 'jar',
    'app', 'deb', 'pkg', 'dmg', 'msi', 'sh', 'ps1', 'shs', 'lnk'
  ];

  // Suspicious extensions
  const suspiciousExtensions = [
    'zip', 'rar', '7z', 'tar', 'gz', 'pdf', 'doc', 'docx', 'xls', 'xlsx'
  ];

  // Check for dangerous extensions
  if (dangerousExtensions.includes(extension)) {
    score += 70;
    threats.push('Malware');
    threats.push('Executable File');
    patterns.push(`Dangerous file extension: .${extension} (can execute code)`);
  }

  // Check for double extensions (e.g., file.pdf.exe)
  const doubleExtMatch = fileName.match(/\.([^.]+)\.([^.]+)$/);
  if (doubleExtMatch) {
    const [, firstExt, secondExt] = doubleExtMatch;
    if (dangerousExtensions.includes(secondExt)) {
      score += 80;
      threats.push('Malware');
      threats.push('Double Extension Trick');
      patterns.push(`Double extension detected: .${firstExt}.${secondExt} (hides true file type)`);
    }
  }

  // Check for suspicious file names (common malware patterns)
  const suspiciousNamePatterns = [
    /^invoice/i, /^receipt/i, /^document/i, /^scan/i, /^photo/i,
    /^image/i, /^picture/i, /^urgent/i, /^important/i
  ];
  
  suspiciousNamePatterns.forEach(pattern => {
    if (pattern.test(fileName) && dangerousExtensions.includes(extension)) {
      score += 35;
      patterns.push(`Suspicious filename pattern: "${fileName}" with dangerous extension`);
    }
  });

  // Check file size (extremely small or large executable files)
  if (dangerousExtensions.includes(extension)) {
    if (size < 1024) { // Less than 1KB
      score += 25;
      patterns.push('Suspiciously small executable file (< 1KB)');
    }
    if (size > 100 * 1024 * 1024) { // Larger than 100MB
      score += 20;
      patterns.push('Very large executable file (> 100MB) - potential bundler');
    }
  }

  // Analyze file content if available (text-based files)
  if (content && typeof content === 'string') {
    // Check for JavaScript/script code patterns
    const scriptPatterns = [
      /eval\(/i, /atob\(/i, /fromCharCode\(/i, /String\.fromCharCode/i,
      /document\.write/i, /innerHTML\s*=/i, /onclick\s*=/i, /onerror\s*=/i,
      /XMLHttpRequest/i, /fetch\(/i, /\.createElement/i
    ];

    scriptPatterns.forEach(pattern => {
      if (pattern.test(content)) {
        score += 30;
        patterns.push(`Suspicious script pattern detected: ${pattern.source}`);
        if (!threats.includes('Malware')) threats.push('Malware');
      }
    });

    // Check for encoded/obfuscated code
    if (content.match(/\\x[0-9a-f]{2}/gi) || content.match(/\\u[0-9a-f]{4}/gi)) {
      score += 40;
      patterns.push('Encoded/obfuscated code detected (malware evasion technique)');
      if (!threats.includes('Malware')) threats.push('Malware');
    }

    // Check for Base64 encoded executables
    const base64ExecPattern = /data:application\/octet-stream;base64,|JVBERi0xLjQK/i; // PDF or executable
    if (base64ExecPattern.test(content)) {
      score += 45;
      patterns.push('Base64 encoded executable detected');
      if (!threats.includes('Malware')) threats.push('Malware');
    }

    // Check for phishing patterns in content
    const textAnalysis = {
      phishing: detectPhishing(content),
      urgency: detectUrgency(content),
      brand: detectBrandImpersonation(content),
      malware: detectMalware(content)
    };

    score += textAnalysis.phishing.score * 0.2;
    score += textAnalysis.urgency.score * 0.15;
    score += textAnalysis.brand.score * 0.2;
    score += textAnalysis.malware.score * 0.3;

    if (textAnalysis.phishing.score > 30) {
      if (!threats.includes('Phishing')) threats.push('Phishing');
    }
    if (textAnalysis.brand.patterns.length > 0) {
      if (!threats.includes('Brand Impersonation')) threats.push('Brand Impersonation');
    }
    if (textAnalysis.malware.score > 25) {
      if (!threats.includes('Malware')) threats.push('Malware');
    }

    patterns.push(...textAnalysis.phishing.patterns);
    patterns.push(...textAnalysis.urgency.patterns);
    patterns.push(...textAnalysis.brand.patterns);
    patterns.push(...textAnalysis.malware.patterns);

    // Check for embedded URLs
    const urlPattern = /https?:\/\/[^\s"<>]+/gi;
    const urls = content.match(urlPattern) || [];
    if (urls.length > 0) {
      // Analyze URLs in content
      urls.forEach(url => {
        const urlAnalysis = analyzeURL(url);
        if (urlAnalysis.score > 40) {
          score += 20;
          patterns.push(`Suspicious URL in document: ${url.substring(0, 50)}`);
        }
      });
    }
  }

  // Check for PDF-specific patterns (if file type suggests PDF)
  if (extension === 'pdf' || type === 'application/pdf') {
    // PDFs can contain JavaScript - suspicious
    if (content && typeof content === 'string') {
      if (content.includes('/JavaScript') || content.includes('/JS')) {
        score += 35;
        patterns.push('PDF contains JavaScript (potential malicious payload)');
        if (!threats.includes('Malware')) threats.push('Malware');
      }
    }
    // Very large PDFs might contain embedded executables
    if (size > 50 * 1024 * 1024) { // > 50MB
      score += 15;
      patterns.push('Unusually large PDF file (> 50MB) - potential embedded content');
    }
  }

  // Check for Office document macros (heuristic - check filename)
  const officeExtensions = ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx'];
  if (officeExtensions.includes(extension)) {
    if (fileName.includes('macro') || fileName.includes('enable')) {
      score += 30;
      patterns.push('Office document may contain macros (potential malware vector)');
    }
  }

  // Suspicious file names with spaces before extension (common trick)
  if (fileName.match(/\s+\.(exe|bat|cmd|scr|vbs)$/i)) {
    score += 50;
    threats.push('Filename Obfuscation');
    patterns.push('Filename contains spaces before extension (hides file type)');
  }

  return { score: Math.min(score, 100), threats, patterns };
}

/**
 * Main risk analysis function - ENHANCED
 */
export function analyzeThreat(input, inputType = 'text') {
  let totalScore = 0;
  const threats = [];
  const allPatterns = [];

  // For document/file analysis
  if (inputType === 'document') {
    const docAnalysis = analyzeDocument(input);
    totalScore += docAnalysis.score;
    threats.push(...(docAnalysis.threats || []));
    allPatterns.push(...(docAnalysis.patterns || []));
  }
  // For URLs, URL analysis is PRIMARY - use full weight
  else if (inputType === 'url') {
    const urlAnalysis = analyzeURL(input);
    // URL analysis is critical - use 80% of score directly (not reduced)
    totalScore += urlAnalysis.score * 0.85;
    threats.push(...(urlAnalysis.threats || []));
    allPatterns.push(...(urlAnalysis.patterns || []));

    // Also analyze URL as text for phishing keywords
    const textAnalysis = {
      phishing: detectPhishing(input),
      urgency: detectUrgency(input),
      brand: detectBrandImpersonation(input),
      malware: detectMalware(input)
    };

    // Add text analysis with reduced weight for URLs (URL structure is primary)
    totalScore += textAnalysis.phishing.score * 0.08;
    totalScore += textAnalysis.urgency.score * 0.04;
    totalScore += textAnalysis.brand.score * 0.02;
    totalScore += textAnalysis.malware.score * 0.01;

    // Add threats from text analysis
    if (textAnalysis.phishing.score > 20) {
      if (!threats.includes('Phishing')) threats.push('Phishing');
    }
    if (textAnalysis.brand.patterns.length > 0) {
      if (!threats.includes('Brand Impersonation')) threats.push('Brand Impersonation');
    }
    if (textAnalysis.malware.score > 15) {
      if (!threats.includes('Malware')) threats.push('Malware');
    }
    if (textAnalysis.urgency.score > 20) {
      if (!threats.includes('Scam')) threats.push('Scam');
    }

    allPatterns.push(...textAnalysis.phishing.patterns);
    allPatterns.push(...textAnalysis.urgency.patterns);
    allPatterns.push(...textAnalysis.brand.patterns);
    allPatterns.push(...textAnalysis.malware.patterns);

  } else {
    // For non-URL inputs, do standard text analysis
    const textAnalysis = {
      phishing: detectPhishing(input),
      urgency: detectUrgency(input),
      brand: detectBrandImpersonation(input),
      malware: detectMalware(input)
    };

    // For text-based inputs, use different weighting
    totalScore += textAnalysis.phishing.score * 0.35;
    totalScore += textAnalysis.urgency.score * 0.25;
    totalScore += textAnalysis.brand.score * 0.25;
    totalScore += textAnalysis.malware.score * 0.15;

    if (textAnalysis.phishing.score > 25) {
      threats.push('Phishing');
    }
    if (textAnalysis.brand.patterns.length > 0) {
      threats.push('Brand Impersonation');
    }
    if (textAnalysis.malware.score > 20) {
      threats.push('Malware');
    }
    if (textAnalysis.urgency.score > 25) {
      threats.push('Scam');
    }

    allPatterns.push(...textAnalysis.phishing.patterns);
    allPatterns.push(...textAnalysis.urgency.patterns);
    allPatterns.push(...textAnalysis.brand.patterns);
    allPatterns.push(...textAnalysis.malware.patterns);
  }

  // Ensure minimum score for any suspicious indicators - STRICTER FOR URLs AND DOCUMENTS
  if (inputType === 'url') {
    // For URLs, be much more aggressive
    if (threats.length > 0 && totalScore < 40) {
      totalScore = 40; // Higher minimum for URLs
    }
    // If URL has ANY suspicious pattern, minimum SUSPICIOUS
    if (allPatterns.length > 0 && totalScore < 30) {
      totalScore = 30;
    }
  } else if (inputType === 'document') {
    // For documents, also be aggressive (executables are dangerous)
    if (threats.length > 0 && totalScore < 35) {
      totalScore = 35; // Higher minimum for documents with threats
    }
    // If document has executable or malware indicators, enforce higher score
    const dangerousThreats = ['Malware', 'Executable File', 'Double Extension Trick'];
    if (dangerousThreats.some(threat => threats.includes(threat))) {
      if (totalScore < 50) {
        totalScore = 50; // High minimum for dangerous file types
      }
    }
  } else {
    if (threats.length > 0 && totalScore < 30) {
      totalScore = 30; // Minimum suspicious score if any threats detected
    }
  }

  // Calculate trust score (inverse of risk)
  const trustScore = Math.max(0, Math.min(100, Math.round(100 - totalScore)));

  // Determine risk level - VERY AGGRESSIVE THRESHOLDS FOR URLs
  let riskLevel;
  if (inputType === 'url') {
    // Stricter thresholds for URLs
    if (trustScore >= 80) {
      riskLevel = 'SAFE';
    } else if (trustScore >= 60) {
      riskLevel = 'LOW';
    } else if (trustScore >= 40) {
      riskLevel = 'SUSPICIOUS';
    } else if (trustScore >= 20) {
      riskLevel = 'HIGH';
    } else {
      riskLevel = 'CRITICAL';
    }
  } else {
    // Standard thresholds for text
    if (trustScore >= 75) {
      riskLevel = 'SAFE';
    } else if (trustScore >= 55) {
      riskLevel = 'LOW';
    } else if (trustScore >= 35) {
      riskLevel = 'SUSPICIOUS';
    } else if (trustScore >= 15) {
      riskLevel = 'HIGH';
    } else {
      riskLevel = 'CRITICAL';
    }
  }

  // If any high-risk threat is detected, enforce higher risk level
  const highRiskThreats = ['Phishing', 'Brand Impersonation', 'Malware', 'IP-based URL', 'Shortened URL'];
  if (highRiskThreats.some(threat => threats.includes(threat))) {
    if (riskLevel === 'SAFE' || riskLevel === 'LOW') {
      riskLevel = 'SUSPICIOUS';
    }
  }
  
  // For URLs with ANY threat, minimum SUSPICIOUS
  if (inputType === 'url' && threats.length > 0 && (riskLevel === 'SAFE' || riskLevel === 'LOW')) {
    riskLevel = 'SUSPICIOUS';
  }

  // Remove duplicate threats
  const uniqueThreats = [...new Set(threats)];
  const uniquePatterns = [...new Set(allPatterns)].slice(0, 12);

  return {
    trustScore,
    riskLevel,
    threats: uniqueThreats,
    patterns: uniquePatterns,
    riskScore: Math.round(totalScore)
  };
}

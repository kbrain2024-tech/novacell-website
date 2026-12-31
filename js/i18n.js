/**
 * NovaCell Therapy language routing
 * Korean and English are separate, stable navigation paths.
 */
(function () {
  'use strict';

  var path = window.location.pathname.replace(/\\/g, '/');
  var isEnglishDirectory = path.indexOf('/en/') !== -1;
  var isKoreanDirectory = path.indexOf('/ko/') !== -1;
  var queryLanguage = new URLSearchParams(window.location.search).get('lang');
  var isKoreanView = isKoreanDirectory || queryLanguage === 'ko';

  var pageMap = {
    'index.html': '',
    'audience-solutions.html': 'audience-solutions',
    'bookstore.html': 'bookstore',
    'chronic-pain.html': 'chronic-pain',
    'contact.html': 'contact',
    'cue.html': 'cue',
    'education.html': 'education',
    'energy-support.html': 'energy-support',
    'events.html': 'events',
    'faq.html': 'faq',
    'healing-points.html': 'healing-points',
    'how-it-works.html': 'how-it-works',
    'inflammation-support.html': 'inflammation-support',
    'nervous-system.html': 'nervous-system',
    'novacell-therapy.html': 'novacell-therapy',
    'protocols.html': 'protocols',
    'recovery-support.html': 'recovery-support',
    'reflex-guide.html': 'reflex-therapy-guide',
    'reflex-therapy-guide.html': 'reflex-therapy-guide',
    'resources.html': 'resources',
    'sleep-support.html': 'sleep-support',
    'sound-studio.html': 'sound-studio',
    'system.html': 'system',
    'videos.html': 'videos',
    'what-is-voltage.html': 'what-is-voltage',
    'why-novacell.html': 'why-novacell'
  };

  function getCurrentFilename() {
    var trimmed = path.replace(/\/+$/, '');
    if (trimmed === '' || trimmed === '/ko' || trimmed === '/en') return 'index.html';
    var segment = trimmed.substring(trimmed.lastIndexOf('/') + 1) || 'index.html';
    try { segment = decodeURIComponent(segment); } catch (error) {}
    if (!segment || segment === 'ko' || segment === 'en') return 'index.html';
    return segment.indexOf('.html') !== -1 ? segment : segment + '.html';
  }

  function koreanTarget(filename) {
    if (filename === 'index.html') return '/ko/';
    var slug = pageMap[filename];
    return slug ? '/ko/' + slug : '/ko/';
  }

  function englishTarget(filename) {
    if (filename === 'index.html') return '/en/';
    var slug = pageMap[filename];
    return slug ? '/en/' + slug : '/en/';
  }

  function rewriteTranslatedHomeLinks() {
    if (!(isEnglishDirectory && isKoreanView)) return;

    document.querySelectorAll('a[href]').forEach(function (link) {
      var raw = link.getAttribute('href');
      if (!raw || raw.charAt(0) === '#' || /^(?:https?:|mailto:|tel:|javascript:|data:)/i.test(raw)) return;

      var hash = '';
      var hashIndex = raw.indexOf('#');
      if (hashIndex !== -1) {
        hash = raw.substring(hashIndex);
        raw = raw.substring(0, hashIndex);
      }

      var queryIndex = raw.indexOf('?');
      if (queryIndex !== -1) raw = raw.substring(0, queryIndex);
      var trimmed = raw.replace(/\/+$/, '');
      var segment = trimmed.substring(trimmed.lastIndexOf('/') + 1);
      var key = !segment || segment === 'ko' || segment === 'en' ? 'index.html' : (segment.indexOf('.html') !== -1 ? segment : segment + '.html');

      if (key in pageMap) {
        var slug = pageMap[key];
        link.setAttribute('href', (slug ? '/ko/' + slug : '/ko/') + hash);
      }
    });
  }

  function renderLanguageSwitch() {
    var filename = getCurrentFilename();
    var wrapper = document.getElementById('langSwitchDropdown');
    var oldButton = document.getElementById('langSwitchBtn');
    if (!wrapper && oldButton) wrapper = oldButton.closest('.lang-switch-dropdown');

    if (!wrapper && isKoreanDirectory && filename !== 'reflex-therapy-guide.html') {
      wrapper = document.createElement('div');
      wrapper.id = 'langSwitchDropdown';
      var host = document.querySelector('.top-bar-right') || document.querySelector('.header-cta-group');
      if (host) host.appendChild(wrapper);
    }

    var directLink = document.getElementById('directLanguageLink');
    if (directLink) directLink.style.display = 'none';
    if (!wrapper) return;

    wrapper.className = 'simple-language-switch';
    wrapper.setAttribute('aria-label', isKoreanView ? '언어 선택' : 'Language selection');
    wrapper.innerHTML =
      '<a class="simple-lang-link' + (isKoreanView ? ' active' : '') + '" href="' + koreanTarget(filename) + '" lang="ko">한국어</a>' +
      '<a class="simple-lang-link' + (!isKoreanView ? ' active' : '') + '" href="' + englishTarget(filename) + '" lang="en">English</a>';
  }

  function initializeLanguageRouting() {
    if (isKoreanView) {
      document.documentElement.lang = 'ko';
      try { window.sessionStorage.setItem('novacell-language', 'ko'); } catch (error) {}
    } else {
      document.documentElement.lang = 'en';
      try { window.sessionStorage.setItem('novacell-language', 'en'); } catch (error) {}
    }
    rewriteTranslatedHomeLinks();
    renderLanguageSwitch();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeLanguageRouting);
  } else {
    initializeLanguageRouting();
  }
})();

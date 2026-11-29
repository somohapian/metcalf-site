/* Public marketing measurement. Never pass return-session tokens or form data as a page URL. */
(function () {
  'use strict';
  var stream = 'G-0R74SX6WZX';
  var privacy = window.navigator || {};
  if (privacy.globalPrivacyControl || privacy.doNotTrack === '1') return;
  if (location.protocol !== 'https:' || !/^(www\.)?metcalfsearch\.com$/.test(location.hostname) || window['ga-disable-' + stream]) return;

  var pages = new Set(('/ /about /activate /assess /blog /candidates /close /comparison /contact /faq /fractional-recruiting ' +
    '/hire-a-service-dispatcher /hire-a-b2b-sales-representative /hire-a-bookkeeper /hire-a-maintenance-technician /hire-a-manufacturing-engineer ' +
    '/hire-without-a-placement-fee /hiring-cost-worksheet /jay-metcalf /keep /keep-check-in /keep-concern /privacy ' +
    '/recruiting-partner /recruiting-partner-plus /recruiting-partner-pro /services /source /stack /stack-field-guide ' +
    '/stack-method /talk /terms /who-we-serve').split(' '));
  var resources = new Set(['/candidate-tracker.pdf', '/interview-worksheet.pdf', '/keep-check-in.pdf', '/keep-concern.pdf', '/stack-field-guide.pdf']);
  var guides = new Set(('/assess /close /hire-a-service-dispatcher /hire-a-b2b-sales-representative /hire-a-bookkeeper /hire-a-maintenance-technician ' +
    '/hire-a-manufacturing-engineer /hire-without-a-placement-fee /keep /keep-check-in /keep-concern /source /stack-field-guide /talk').split(' '));
  var rosiePages = new Set(['/', '/help', '/help/samples/free-careers-page', '/help/samples/scorecard', '/help/samples/offer-letter']);

  function publicPath(url) {
    var clean = url.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
    if (pages.has(clean) || resources.has(clean)) return clean;
    // Article slugs can also appear in untrusted links or referrers; use one group.
    return /^\/blog\/[a-z0-9-]+$/.test(clean) ? '/blog/article' : '';
  }

  function metcalfHost(url) {
    return url.protocol === 'https:' && !url.port && !url.username && !url.password &&
      /^(www\.)?metcalfsearch\.com$/.test(url.hostname);
  }

  var canonical = document.querySelector('link[rel="canonical"]');
  var path = '/404';
  if (canonical) {
    try {
      var target = new URL(canonical.href);
      if (target.hostname === 'metcalfsearch.com') path = target.pathname;
    } catch (_) {}
  }
  var publicUrl = new URL(path, location.origin);
  var params = new URLSearchParams(location.search);
  // Use the same public campaign vocabulary as the inquiry receipt.
  // Free-text terms, ad content and externally supplied IDs can identify an individual.
  var publicLabels = {
    utm_source: 'apply.ms bing chatgpt chatgpt.com claude claude.ai copilot duckduckgo email event facebook facebook.com fb gemini gemini.google.com glassdoor google google.com grok grok.com ig indeed instagram linkedin linkedin.com lnkd.in metcalfsearch metcalfsearch.com newsletter openai partner perplexity perplexity.ai podcast print qr reddit referral sms t.co threads tiktok twitter x yahoo youtube',
    utm_medium: 'affiliate ai-assistant banner check cpc display e-mail email event footer groups newsletter organic paid paid-search paid-social paid_search paid_social paidsearch paidsocial partner ppc print qr referral sms social social-media social_media video',
    utm_campaign: 'careers-page diy-hiring partner-referrals'
  };
  Object.keys(publicLabels).forEach(function (key) {
    var value = (params.get(key) || '').trim().toLowerCase();
    if (publicLabels[key].split(' ').includes(value)) publicUrl.searchParams.set(key, value);
  });
  var referrer = '';
  try {
    var from = new URL(document.referrer);
    if (/^https?:$/.test(from.protocol)) {
      // Retain which public site page led here. Strip queries, fragments and private routes.
      var previous = metcalfHost(from) ? publicPath(from) : '';
      referrer = from.origin + (previous || '/');
    }
  } catch (_) {}

  var originPath = canonical ? publicPath(publicUrl) : '';
  var group = originPath === '/candidates' ? 'candidate_information' : 'employer_marketing';
  if (!originPath || originPath === '/privacy' || originPath === '/terms') group = 'site_utility';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('set','linker',{domains:['metcalfsearch.com','apply.ms']});
  window.gtag('config', stream, {page_location: publicUrl.href, page_referrer: referrer, content_group: group,
    allow_google_signals: false, allow_ad_personalization_signals: false});
  // Capture intentional navigation without collecting the link text, user input,
  // raw href, arbitrary hash or query. Page views remain the arrival measure.
  function destinationOf(url) {
    if (url.protocol === 'mailto:' && ['info@metcalfsearch.com', 'rosie@apply.ms'].includes(url.pathname.toLowerCase())) {
      return {site: url.pathname.toLowerCase().endsWith('@apply.ms') ? 'apply.ms' : 'metcalfsearch.com', path: 'email', type: 'email'};
    }
    if (url.protocol === 'tel:' && url.pathname === '+16144346646') {
      return {site: 'metcalfsearch.com', path: 'phone', type: 'phone'};
    }
    var dest, type, site;
    if (metcalfHost(url)) {
      site = 'metcalfsearch.com';
      dest = publicPath(url);
      if (!dest) return;
      type = guides.has(dest) ? 'guide' : 'page';
      if (resources.has(dest)) type = 'resource';
      if (dest === '/hiring-cost-worksheet') type = 'worksheet';
      if (dest === '/contact') type = 'contact';
      if (dest === '/candidates') type = 'candidate_information';
      if (dest === '/activate' || dest === '/comparison' || /^\/recruiting-partner(?:-plus|-pro)?$/.test(dest)) type = 'plans';
      // A few on-page calls to action are meaningful destinations. Other
      // in-page anchors (skip links, glossary entries, menu toggles) are noise.
      var section = '';
      if (dest === '/' && url.hash === '#tiers') { section = '#tiers'; type = 'plans'; }
      if (/^\/recruiting-partner(?:-plus|-pro)?$/.test(dest) && url.hash === '#checkout') { section = '#checkout'; type = 'checkout_section'; }
      if ((dest === '/activate' || dest === '/contact') && url.hash === '#contact') { section = '#contact'; type = 'contact'; }
      if (dest === '/stack-field-guide' && ['#interview-worksheet', '#candidate-tracker'].includes(url.hash)) { section = url.hash; type = 'resource'; }
      if (dest === originPath && (!section || section === location.hash)) return;
      dest += section;
    } else if (url.origin === 'https://apply.ms' && !url.username && !url.password) {
      site = 'apply.ms';
      dest = url.pathname.replace(/\/$/, '') || '/';
      if (!rosiePages.has(dest)) return;
      dest = dest === '/' ? '/' : dest + '/';
      if (dest === '/' && ['#free','#plan','#preview'].includes(url.hash)) dest += url.hash;
      type = 'rosie';
    } else {
      return;
    }
    return {site: site, path: dest, type: type, url: 'https://' + site + dest};
  }

  function trackNavigation(event) {
    if (event.defaultPrevented || !event.target || !event.target.closest) return;
    if (event.type === 'auxclick' ? event.button !== 1 : event.button > 0) return;
    // A print request is a worksheet action. Never inspect worksheet fields
    // or call a request a completed print, purchase or inquiry.
    if (event.type === 'click' && originPath === '/hiring-cost-worksheet' && event.target.closest('#cost-print')) {
      window.gtag('event', 'worksheet_print_request', {send_to: stream, origin_path: originPath});
      return;
    }
    var link = event.target.closest('a[href]');
    if (!link) return;
    var dest;
    try { dest = destinationOf(new URL(link.href)); } catch (_) { return; }
    if (!dest) return;
    var placement = 'content';
    if (link.closest('footer')) placement = 'footer';
    else if (link.closest('.topnav')) placement = 'navigation';
    else if (link.closest('#tier-quiz')) placement = 'plan_selector';
    var params = {send_to: stream, origin_path: originPath, destination_site: dest.site,
      destination_path: dest.path, navigation_type: dest.type, link_placement: placement};
    if (dest.url) {
      params.link_url = dest.url;
      params.link_domain = dest.site;
    }
    window.gtag('event', 'marketing_navigation', params);
  }
  if (originPath) {
    document.addEventListener('click', trackNavigation);
    document.addEventListener('auxclick', trackNavigation);
  }
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + stream;
  document.head.appendChild(script);
})();

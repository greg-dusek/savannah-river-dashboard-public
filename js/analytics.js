// Google Tag Manager, which carries the site's Google Analytics tag. Loaded in the background, so the page does not wait
// for it, and skipped when the page is opened from a workstation preview so that testing is not counted as use.
(function (w, d, id) {
  if (!location.hostname || /^(localhost|127\.|\[?::1)/.test(location.hostname)) return;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = d.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
  d.head.appendChild(s);
})(window, document, 'GTM-NMKVRJ67');

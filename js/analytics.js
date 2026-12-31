// Google Analytics (GA4). Loaded in the <head> of index.html and case-academy/index.html.
// Paste the Measurement ID from Google Analytics here; until then nothing loads.
// Previews and local copies are never counted, only perrykramer.com.
(function () {
    const GA_ID = ''; // 'G-XXXXXXXXXX'
    if (!GA_ID || !/^(www\.)?perrykramer\.com$/.test(location.hostname)) return;

    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }

    // No ad tracking for anyone, and no analytics cookies in the EEA, UK and Switzerland
    // (those need the visitor's consent). The region-specific default wins over the general one.
    const ads = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
    gtag('consent', 'default', {
        ...ads,
        analytics_storage: 'denied',
        region: ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV',
            'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH']
    });
    gtag('consent', 'default', { ...ads, analytics_storage: 'granted' });

    // A direct visit to /mental-models goes through 404.html, which hides where the visitor
    // came from. 404.html saves the real referrer; use it so traffic sources stay right.
    const config = {};
    try {
        const saved = sessionStorage.getItem('entryReferrer');
        sessionStorage.removeItem('entryReferrer');
        if (saved !== null && new URLSearchParams(location.search).has('p')) config.page_referrer = saved;
    } catch (e) { /* storage blocked */ }

    gtag('js', new Date());
    gtag('config', GA_ID, config);

    // Which book, essay, model or photo people open
    window.trackOpen = (section, title) => {
        gtag('event', 'select_content', { content_type: section, content_id: title });
    };

    // Load after the page has put its clean URL back, so the first view is /mental-models, not /?p=...
    // Section changes after that are counted by GA's own "browser history events" setting.
    document.addEventListener('DOMContentLoaded', () => {
        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
        document.head.appendChild(s);
    });
})();

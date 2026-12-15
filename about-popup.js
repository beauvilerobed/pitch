// "Who's Behind AniPoint" popup, shared by every page.
// Any link ending in #about (or marked data-about) opens it in place instead of going to the homepage.
// Images load from this script's own folder, so it works from the site root and from research/.
(function () {
    if (!window.HTMLDialogElement) { return; }
    var me = document.currentScript || document.querySelector('script[src$="about-popup.js"]');
    var base = me ? me.src.replace(/[^\/]*$/, '') : '';

    var style = document.createElement('style');
    style.textContent = [
        '#ap-dialog { margin: auto; padding: 0; border: 0; max-width: 760px; width: calc(100% - 32px); max-height: calc(100vh - 32px);',
        '  background: #fff; color: #0f1a2b; font-family: Inter, Helvetica, Arial, sans-serif; line-height: 1.6; box-shadow: 0 30px 80px rgba(0,0,0,0.35); }',
        '#ap-dialog::backdrop { background: rgba(10,18,31,0.6); }',
        '#ap-dialog[open] { animation: ap-pop 0.35s cubic-bezier(.2,.9,.3,1.1); }',
        '#ap-dialog[open]::backdrop { animation: ap-fade 0.3s ease; }',
        '#ap-dialog .ap-head { display: flex; justify-content: space-between; align-items: center; padding: 26px 24px;',
        '  background: linear-gradient(100deg, rgba(10,18,31,0.92) 0%, rgba(15,26,43,0.8) 60%, rgba(15,26,43,0.6) 100%), url("' + base + 'images/cta.jpg") center 40% / cover no-repeat, #0f1a2b; }',
        '#ap-dialog .ap-head h3 { margin: 0; color: #fff; font-size: 1.25rem; font-weight: 700; line-height: 1.3; letter-spacing: -0.01em; }',
        '#ap-dialog .ap-close { background: none; border: 0; padding: 0 2px; font: inherit; font-size: 1.6rem; line-height: 1; cursor: pointer; color: rgba(255,255,255,0.75); }',
        '#ap-dialog .ap-close:hover { color: #fff; }',
        '#ap-dialog .ap-body { display: grid; grid-template-columns: 96px 1fr; gap: 24px; padding: 28px 24px 32px; }',
        '#ap-dialog .ap-portrait { position: relative; width: 96px; height: 96px; line-height: 0; }',
        '#ap-dialog .ap-portrait img { display: block; width: 96px; height: 96px; border: 2px solid #0f1a2b; border-radius: 50% !important; }',
        '#ap-dialog .ap-pulse { position: absolute; left: 50%; top: 50%; width: 70%; aspect-ratio: 1; border: 2px solid #0388c5; border-radius: 50% !important;',
        '  opacity: 0; transform: translate(-50%, -50%) scale(0.08); animation: ap-pulse 3.6s cubic-bezier(0.2, 0.6, 0.3, 1) infinite; pointer-events: none; }',
        '#ap-dialog .ap-pulse + .ap-pulse { animation-delay: 1.8s; }',
        '#ap-dialog .ap-name { font-size: 1.2rem; font-weight: 800; line-height: 1.4; }',
        '#ap-dialog .ap-title { color: #64748b; font-size: 0.92rem; margin-bottom: 16px; }',
        '#ap-dialog h4 { margin: 18px 0 4px; font-size: 0.95rem; font-weight: 700; color: #0f1a2b; text-transform: none; letter-spacing: 0; }',
        '#ap-dialog p { margin: 0; max-width: none; color: #475569; font-size: 0.96rem; }',
        '#ap-dialog .ap-cta { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }',
        '#ap-dialog .ap-btn { display: inline-block; font: inherit; font-weight: 600; font-size: 0.97rem; line-height: 1.6; padding: 12px 22px; text-decoration: none; text-transform: none; letter-spacing: 0;',
        '  border: 1px solid #ccd5df; color: #0f1a2b; background: #fff; transition: background-color 0.25s ease, border-color 0.25s ease; }',
        '#ap-dialog .ap-btn:hover { border-color: #0f1a2b; background: #f5f8fb; text-decoration: none; }',
        '#ap-dialog .ap-btn.solid { background: #0388c5; border-color: #0388c5; color: #fff; }',
        '#ap-dialog .ap-btn.solid:hover { background: #026b9c; border-color: #026b9c; }',
        '@keyframes ap-pop { from { opacity: 0; transform: translateY(18px) scale(0.97); } to { opacity: 1; transform: none; } }',
        '@keyframes ap-fade { from { opacity: 0; } to { opacity: 1; } }',
        '@keyframes ap-pulse { 0% { opacity: 0.9; transform: translate(-50%, -50%) scale(0.08); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(1); } }',
        '@media (max-width: 640px) { #ap-dialog .ap-body { grid-template-columns: 1fr; gap: 18px; padding: 22px 18px 26px; } #ap-dialog .ap-head { padding: 20px 18px; } #ap-dialog .ap-btn { width: 100%; text-align: center; } }',
        '@media (prefers-reduced-motion: reduce) { #ap-dialog[open], #ap-dialog[open]::backdrop { animation: none; } #ap-dialog .ap-pulse { display: none; } }'
    ].join('\n');
    document.head.appendChild(style);

    var dlg = document.createElement('dialog');
    dlg.id = 'ap-dialog';
    dlg.setAttribute('aria-labelledby', 'ap-title');
    // Stand-in until a headshot is supplied: swap the map for images/founder.jpg (alt "Robed Beauvile-Owen") and drop the pulse spans
    dlg.innerHTML = ''
        + '<div class="ap-head"><h3 id="ap-title">Who\'s Behind AniPoint</h3><button type="button" class="ap-close" aria-label="Close">&times;</button></div>'
        + '<div class="ap-body">'
        +   '<div class="ap-portrait" aria-hidden="true"><img src="' + base + 'images/map-opportunity.svg" alt="" width="96" height="96"><span class="ap-pulse"></span><span class="ap-pulse"></span></div>'
        +   '<div>'
        +     '<div class="ap-name">Robed Beauvile-Owen, PhD</div>'
        +     '<div class="ap-title">Founder, PhD in Mathematics, analytics and forecasting</div>'
        +     '<p>Choosing a site comes down to predicting how customers will behave before the doors open. I spent more than four years building forecasting models for businesses, including models that showed teams which campaigns would work two months before the results came in.</p>'
        +     '<h4>Why AniPoint</h4>'
        +     '<p>Opening a new location is one of the biggest decisions a business makes, and a single traffic count rarely tells the whole story. I started AniPoint to give companies, owners and their lenders a clear, independent answer, documented so it holds up to review.</p>'
        +     '<div class="ap-cta">'
        +       '<a href="https://calendly.com/rbeauvile-anipointresearch" class="ap-btn solid" target="_blank" rel="noopener" data-goatcounter-click="about-book-call">Book a 15-Minute Call</a>'
        +       '<a href="https://www.linkedin.com/in/robedbeauvile/" class="ap-btn" target="_blank" rel="noopener" data-goatcounter-click="about-linkedin">Connect on LinkedIn</a>'
        +     '</div>'
        +   '</div>'
        + '</div>';
    document.body.appendChild(dlg);

    function open() { if (!dlg.open) { dlg.showModal(); } }
    dlg.querySelector('.ap-close').addEventListener('click', function () { dlg.close(); });
    // a click on the backdrop closes it
    dlg.addEventListener('click', function (e) {
        var r = dlg.getBoundingClientRect();
        if (e.target === dlg && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) { dlg.close(); }
    });
    // catch About links wherever they point (#about, ./#about, ../#about, homepage.html#about)
    document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href$="#about"], [data-about]');
        if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) { return; }
        e.preventDefault();
        open();
        // the mobile menu, if open, closes behind the popup
        var nav = document.getElementById('primaryNav'), toggle = document.getElementById('navToggle');
        if (nav && nav.classList.contains('open')) { nav.classList.remove('open'); if (toggle) { toggle.setAttribute('aria-expanded', 'false'); } }
    });
    if (location.hash === '#about') { open(); }
})();

(function () {
    var root = document.documentElement;
    var titleDe = document.title;

    function read() {
        try { return localStorage.getItem('lang'); } catch (e) { return null; }
    }
    function store(lang) {
        try { localStorage.setItem('lang', lang); } catch (e) {}
    }

    function setLang(lang) {
        root.setAttribute('data-lang', lang);
        root.lang = lang;
        if (root.dataset.titleEn) document.title = lang === 'en' ? root.dataset.titleEn : titleDe;
        document.querySelectorAll('.lang-toggle button').forEach(function (b) {
            var on = b.dataset.set === lang;
            b.classList.toggle('active', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
    }

    var param = new URLSearchParams(location.search).get('lang');
    var lang = 'de';
    if (param === 'de' || param === 'en') {
        lang = param;
        store(lang);
    } else if (read() === 'en') {
        lang = 'en';
    }
    root.setAttribute('data-lang', lang);
    root.lang = lang;

    document.addEventListener('DOMContentLoaded', function () {
        titleDe = document.title;
        setLang(lang);
        document.querySelectorAll('.lang-toggle button').forEach(function (b) {
            b.addEventListener('click', function () {
                store(b.dataset.set);
                setLang(b.dataset.set);
                var url = new URL(location.href);
                if (url.searchParams.has('lang')) {
                    url.searchParams.delete('lang');
                    history.replaceState(null, '', url);
                }
            });
        });

        var toggle = document.querySelector('.mobile-toggle');
        var links = document.querySelector('.nav-links');
        if (toggle && links) {
            toggle.addEventListener('click', function () {
                var open = links.classList.toggle('open');
                toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            });
            var close = function () {
                links.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            };
            links.addEventListener('click', function (e) {
                if (e.target.closest('a')) close();
            });
            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && links.classList.contains('open')) {
                    close();
                    toggle.focus();
                }
            });
        }
    });
})();

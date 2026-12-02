// =====================================================
// BAOLIN TRADING SDN. BHD. - Site interactions
// =====================================================

(function () {
    'use strict';

    var navbar = document.getElementById('navbar');

    // Navbar shadow on scroll
    if (navbar) {
        var onScrollNav = function () {
            navbar.classList.toggle('scrolled', window.scrollY > 30);
        };
        window.addEventListener('scroll', onScrollNav, { passive: true });
        onScrollNav();
    }

    // Mobile navigation
    var navToggle = document.getElementById('navToggle');
    var navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        var icon = navToggle.querySelector('i');

        var closeMenu = function () {
            navMenu.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
            if (icon) { icon.className = 'fas fa-bars'; }
        };

        navToggle.addEventListener('click', function () {
            var open = navMenu.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(open));
            if (icon) { icon.className = open ? 'fas fa-times' : 'fas fa-bars'; }
        });

        navMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', function (event) {
            if (!navMenu.classList.contains('open')) { return; }
            if (navMenu.contains(event.target) || navToggle.contains(event.target)) { return; }
            closeMenu();
        });
    }

    // Smooth scroll for in-page anchors, offset by the fixed navbar
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (event) {
            var id = anchor.getAttribute('href');
            if (!id || id === '#') { return; }
            var target = document.querySelector(id);
            if (!target) { return; }
            event.preventDefault();
            var offset = navbar ? navbar.offsetHeight : 70;
            var top = target.getBoundingClientRect().top + window.pageYOffset - offset + 2;
            window.scrollTo({ top: top, behavior: 'smooth' });
        });
    });

    // Active nav link highlighting
    var navLinks = document.querySelectorAll('.nav-link');
    var sections = document.querySelectorAll('section[id]');

    var updateActiveLink = function () {
        if (!navLinks.length || !sections.length) { return; }
        var scrollPos = window.pageYOffset + 140;
        var currentId = '';

        sections.forEach(function (section) {
            if (scrollPos >= section.offsetTop) {
                currentId = section.getAttribute('id');
            }
        });

        navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
        });
    };

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();

    // Reveal on scroll
    var revealItems = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        revealItems.forEach(function (item) { observer.observe(item); });
    } else {
        revealItems.forEach(function (item) { item.classList.add('fade-in'); });
    }

    // Back to top
    var backToTop = document.getElementById('backToTop');

    if (backToTop) {
        var onScrollTop = function () {
            backToTop.classList.toggle('show', window.scrollY > 400);
        };
        window.addEventListener('scroll', onScrollTop, { passive: true });
        onScrollTop();

        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Footer year
    var yearEls = document.querySelectorAll('[data-year]');
    var year = String(new Date().getFullYear());
    yearEls.forEach(function (el) { el.textContent = year; });
})();

document.addEventListener('DOMContentLoaded', function () {

    // ================================================
    // MOBILE MENU
    // ================================================

    const mobileBtn = document.getElementById('mobile_btn');
    const mobileMenu = document.getElementById('mobile_menu');
    const mobileLinks = document.querySelectorAll('#mobile_nav_list a');

    if (mobileBtn && mobileMenu) {
        function syncIcon() {
            const icon = mobileBtn.querySelector('i');
            if (!icon) return;
            if (mobileMenu.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-x');
            } else {
                icon.classList.replace('fa-x', 'fa-bars');
            }
        }

        function openMenu() {
            mobileMenu.classList.add('active');
            mobileBtn.setAttribute('aria-expanded', 'true');
            syncIcon();
        }

        function closeMenu() {
            mobileMenu.classList.remove('active');
            mobileBtn.setAttribute('aria-expanded', 'false');
            syncIcon();
        }

        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.contains('active') ? closeMenu() : openMenu();
        });

        mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') closeMenu();
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 1100) closeMenu();
        });

        syncIcon();
    }

    // ================================================
    // SCROLL REVEAL ANIMATIONS
    // ================================================

    const revealEls = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && revealEls.length) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    // Stagger siblings in the same parent
                    const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal:not(.visible)'));
                    const delay = siblings.indexOf(entry.target) * 80;
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, delay);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        revealEls.forEach(el => revealObserver.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('visible'));
    }

    // ================================================
    // ACTIVE NAV SECTION TRACKING
    // ================================================

    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('#nav_list .nav-item');
    const mobileNavItems = document.querySelectorAll('#mobile_nav_list .nav-item');

    if ('IntersectionObserver' in window && sections.length && navItems.length) {
        const updateNavLinks = (linkHref) => {
            [navItems, mobileNavItems].forEach(navList => {
                navList.forEach(item => {
                    item.classList.remove('active');
                    const link = item.querySelector('a');
                    if (link) {
                        link.removeAttribute('aria-current');
                        if (link.getAttribute('href') === linkHref) {
                            item.classList.add('active');
                            link.setAttribute('aria-current', 'page');
                        }
                    }
                });
            });
        };

        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateNavLinks('#' + entry.target.id);
                }
            });
        }, { threshold: 0.45 });

        sections.forEach(section => sectionObserver.observe(section));
    }

    // ================================================
    // HEADER SCROLL SHADOW
    // ================================================

    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.style.borderBottomColor = 'rgba(124, 58, 237, 0.15)';
            } else {
                header.style.borderBottomColor = 'rgba(255, 255, 255, 0.07)';
            }
        }, { passive: true });
    }

});
